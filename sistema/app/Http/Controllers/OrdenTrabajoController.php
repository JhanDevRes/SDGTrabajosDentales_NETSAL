<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use App\Models\Material;
use App\Models\OrdenTrabajo;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

/**
 * Gestión de órdenes de trabajo (crear, listar, ver, editar, anular y cambiar estado).
 *
 * Optimizaciones aplicadas:
 *  1. Listado con columnas explícitas y solo la relación que se muestra
 *     (cliente). Antes se cargaba también "responsable" sin usarlo.
 *  2. Se eliminó el ORDER BY con CASE WHEN, que impedía usar índices y
 *     obligaba a ordenar toda la tabla en memoria.
 *  3. Los filtros usan los scopes del modelo (pendientes, atrasadas, buscar).
 *  4. El selector de clientes trae solo las columnas necesarias; el responsable
 *     se asigna automáticamente al usuario que registra la orden.
 */
class OrdenTrabajoController extends Controller
{
    /** Columnas necesarias para dibujar el listado. */
    private const COLUMNAS_LISTADO = [
        'id',
        'codigo',
        'cliente_id',
        'paciente',
        'tipo_trabajo',
        'estado',
        'fecha_ingreso',
        'fecha_entrega',
        'precio',
    ];

    public function index(Request $request): View
    {
        $busqueda = trim((string) $request->input('q'));
        $user = $request->user();

        $ordenes = OrdenTrabajo::query()
            ->select(self::COLUMNAS_LISTADO)
            ->with('cliente:id,nombre')
            ->when($user->esOdontologo(), fn ($query) => $query->paraUsuarioPortal($user->id))
            ->when($request->filled('estado'), fn ($query) => $query->enEstado((string) $request->input('estado')))
            ->when($request->filled('cliente_id'), fn ($query) => $query->where('cliente_id', $request->integer('cliente_id')))
            ->when($request->boolean('atrasadas'), fn ($query) => $query->atrasadas())
            ->when($busqueda !== '', fn ($query) => $query->buscar($busqueda))
            ->orderByDesc('fecha_ingreso')
            ->orderByDesc('id')
            ->paginate(10)
            ->withQueryString();

        $estados = OrdenTrabajo::ESTADOS;

        // El odontólogo no necesita el filtro por cliente: solo ve los suyos.
        $clientes = $user->esOdontologo()
            ? collect()
            : Cliente::query()->select(['id', 'nombre'])->orderBy('nombre')->get();

        return view('ordenes.index', compact('ordenes', 'estados', 'clientes', 'busqueda'));
    }

    public function create(Request $request): View
    {
        $clientes = Cliente::query()
            ->select(['id', 'nombre', 'tipo'])
            ->activos()
            ->orderBy('nombre')
            ->get();

        $orden = new OrdenTrabajo([
            'fecha_ingreso' => now()->toDateString(),
            'estado' => 'recibido',
            'user_id' => $request->user()->id,
        ]);
        $orden->setRelation('responsable', $request->user());

        return view('ordenes.create', compact('clientes', 'orden'));
    }

    public function store(Request $request): RedirectResponse
    {
        $datos = $this->validar($request);
        $datos['estado'] = 'recibido';
        $datos['user_id'] = $request->user()->id;

        // La orden y su primer seguimiento se guardan en una sola transacción.
        $orden = DB::transaction(function () use ($datos, $request) {
            $orden = OrdenTrabajo::create($datos);

            $orden->seguimientos()->create([
                'user_id' => $request->user()->id,
                'estado' => 'recibido',
                'fecha' => now(),
                'observacion' => 'Orden registrada en recepción.',
            ]);

            return $orden;
        });

        return redirect()
            ->route('ordenes.show', $orden)
            ->with('success', "Orden {$orden->codigo} registrada correctamente.");
    }

    public function show(Request $request, OrdenTrabajo $orden): View
    {
        $this->autorizarLectura($request, $orden);

        // Eager loading de todo lo que la vista necesita (evita N+1 en la línea de tiempo y consumos).
        $orden->load([
            'cliente:id,nombre,telefono,email',
            'responsable:id,name,rol',
            'seguimientos' => fn ($query) => $query->select(['id', 'orden_trabajo_id', 'user_id', 'estado', 'fecha', 'observacion']),
            'seguimientos.usuario:id,name',
            'consumos:id,orden_trabajo_id,material_id,cantidad,costo_unitario',
            'consumos.material:id,nombre,unidad',
            'entrega:id,orden_trabajo_id,user_id,tipo,fecha,receptor,confirmado,observacion',
            'entrega.usuario:id,name',
        ]);

        $estadosPermitidos = $request->user()->estadosPermitidos();
        $estados = OrdenTrabajo::ESTADOS;

        $materiales = $request->user()->puedeVerModulo('materiales')
            ? Material::query()
                ->select($request->user()->puedeVerCostos()
                    ? ['id', 'nombre', 'unidad', 'stock', 'costo']
                    : ['id', 'nombre', 'unidad', 'stock'])
                ->activos()
                ->orderBy('nombre')
                ->get()
            : collect();

        return view('ordenes.show', compact('orden', 'estadosPermitidos', 'estados', 'materiales'));
    }

    public function edit(Request $request, OrdenTrabajo $orden): View
    {
        $this->autorizarLectura($request, $orden);
        abort_if($orden->estaCerrada(), 403, 'La orden está cerrada y no puede editarse.');

        $orden->loadMissing(['cliente:id,nombre,tipo', 'responsable:id,name']);

        return view('ordenes.edit', compact('orden'));
    }

    public function update(Request $request, OrdenTrabajo $orden): RedirectResponse
    {
        abort_if($orden->estaCerrada(), 403, 'La orden está cerrada y no puede editarse.');

        $orden->update($this->validar($request, $orden));

        return redirect()
            ->route('ordenes.show', $orden)
            ->with('success', 'Orden actualizada correctamente.');
    }

    public function destroy(Request $request, OrdenTrabajo $orden): RedirectResponse
    {
        // Anular deja la orden fuera de la facturación: solo administración.
        if (! $request->user()->puedeAnular()) {
            abort(403, 'Solo administración puede anular una orden.');
        }

        if ($orden->estado === 'entregado') {
            return back()->with('error', 'No se puede anular una orden que ya fue entregada.');
        }

        // Baja lógica: la orden se conserva para el historial y los reportes.
        $orden->update(['estado' => 'anulado']);

        $orden->seguimientos()->create([
            'user_id' => $request->user()->id,
            'estado' => 'anulado',
            'fecha' => now(),
            'observacion' => 'Orden anulada.',
        ]);

        return redirect()
            ->route('ordenes.index')
            ->with('success', "Orden {$orden->codigo} anulada.");
    }

    public function cambiarEstado(Request $request, OrdenTrabajo $orden): RedirectResponse
    {
        $datos = $request->validate([
            'estado' => ['required', Rule::in(array_keys(OrdenTrabajo::ESTADOS))],
            'observacion' => ['nullable', 'string', 'max:500'],
        ]);

        if ($datos['estado'] === 'entregado') {
            return back()->with('error', 'Registre y confirme la entrega desde el módulo Entregas.');
        }

        if ($orden->estaCerrada()) {
            return back()->with('error', 'La orden está cerrada y no admite cambios de estado.');
        }

        $user = $request->user();

        // Autorización a nivel de dominio: cada rol avanza solo los estados que le corresponden.
        if (! in_array($datos['estado'], $user->estadosPermitidos(), true)) {
            abort(403, 'Su rol no puede registrar ese estado de producción.');
        }

        $orden->update(['estado' => $datos['estado']]);

        $orden->seguimientos()->create([
            'user_id' => $user->id,
            'estado' => $datos['estado'],
            'fecha' => now(),
            'observacion' => $datos['observacion'] ?: 'Cambio de estado a '.$orden->estadoNombre().'.',
        ]);

        if ($datos['estado'] === 'entregado' && $orden->entrega !== null) {
            $orden->entrega->update(['confirmado' => true]);
        }

        return back()->with('success', 'Estado actualizado a '.$orden->estadoNombre().'.');
    }

    /**
     * Verifica que un odontólogo solo abra órdenes de sus propios clientes.
     * Se usa exists() (una sola fila) en lugar de count().
     */
    private function autorizarLectura(Request $request, OrdenTrabajo $orden): void
    {
        $user = $request->user();

        if ($user->esOdontologo() && ! $user->clientes()->whereKey($orden->cliente_id)->exists()) {
            abort(403, 'No tiene acceso a esta orden de trabajo.');
        }
    }

    /**
     * Reglas de validación compartidas por store y update.
     *
     * @return array<string, mixed>
     */
    private function validar(Request $request, ?OrdenTrabajo $orden = null): array
    {
        $reglas = [
            'cliente_id' => [
                'required',
                Rule::exists('clientes', 'id')->where('activo', true),
            ],
            'paciente' => ['nullable', 'string', 'max:120'],
            'tipo_trabajo' => ['required', 'string', 'max:100'],
            'fecha_ingreso' => ['required', 'date'],
            'fecha_entrega' => ['nullable', 'date', 'after_or_equal:fecha_ingreso'],
            'notas' => ['nullable', 'string', 'max:2000'],
        ];

        if ($orden !== null) {
            unset($reglas['cliente_id']);
        }

        // El precio lo definen administración y recepción. Diseño y fresado
        // registran el trabajo sin tocar el importe (ver User::puedeVerPrecios()).
        if ($request->user()->puedeVerPrecios()) {
            $reglas['precio'] = ['required', 'numeric', 'min:0', 'max:999999.99'];
        }

        $datos = $request->validate($reglas, [], [
            'cliente_id' => 'cliente',
            'paciente' => 'paciente',
            'tipo_trabajo' => 'tipo de trabajo',
            'fecha_ingreso' => 'fecha de ingreso',
            'fecha_entrega' => 'fecha de entrega',
            'precio' => 'precio',
            'notas' => 'notas',
        ]);

        if (! $request->user()->puedeVerPrecios()) {
            $datos['precio'] = $request->route('orden')?->precio ?? 0;
        }

        return $datos;
    }
}
