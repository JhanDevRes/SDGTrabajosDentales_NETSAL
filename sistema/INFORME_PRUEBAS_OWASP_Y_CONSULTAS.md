# Informe de pruebas de seguridad OWASP y optimización de consultas

**Proyecto:** NETSAL - Sistema de gestión de laboratorio dental
**Fecha de revisión:** 1 de diciembre de 2026
**Entorno revisado:** desarrollo local, Laravel 12, PHP 8.2.12 y MariaDB 10.4.32

## Resumen

En este informe explicamos algunas comprobaciones de seguridad y de consultas que realizamos en NETSAL. El objetivo fue revisar riesgos importantes sin ejecutar una batería automatizada: el proyecto todavía no tiene pruebas preparadas en `tests/` y no se ejecutó `php artisan test`.

Las evidencias medidas muestran que una entrada manipulada en la consulta pública no devolvió órdenes, que una solicitud de contacto incompleta fue rechazada y que `composer audit` no encontró avisos de seguridad. También comparamos el número de consultas del listado de órdenes: bajó de 10 a 2 al cargar la relación de cliente con eager loading.

Esto no significa que el sistema ya tenga una certificación OWASP ni que todas las pruebas de seguridad estén terminadas. La comprobación manual de XSS y permisos por rol aún debe hacerse en el navegador. Además, antes de publicar hay que definir una política CSP y reducir los datos personales que entrega la consulta pública.

## 1. Objetivo y alcance

Revisamos controles que se relacionan con riesgos conocidos de OWASP, en particular inyección, validación de entradas, CSRF, control de acceso, configuración segura y dependencias. También observamos los planes `EXPLAIN` de seis consultas y comparamos el problema N+1 con su solución.

Las pruebas se realizaron en el sistema local de NETSAL y en su propia base de datos de desarrollo. No se hicieron peticiones a sistemas ajenos ni se ejecutaron herramientas de escaneo intrusivo. Los resultados son una revisión académica/manual, no una auditoría de seguridad completa ni una medición de carga de producción.

## 2. Entorno y herramientas

| Elemento | Valor |
| --- | --- |
| Aplicación | Laravel 12 |
| PHP | 8.2.12 |
| Base de datos local | `NetsalDB` |
| Motor local | MariaDB 10.4.32 |
| Diagnóstico SQL | `php artisan netsal:diagnostico --limite=20` |
| Dependencias PHP | `composer audit` |
| Pruebas automatizadas | No ejecutadas; no se usó `php artisan test` |

El diagnóstico encontró nueve órdenes disponibles para la comparación N+1. Los valores de `rows` mostrados por `EXPLAIN` son estimaciones del optimizador de la base de datos, no una medición de milisegundos ni necesariamente el número exacto de filas devueltas.

## 3. Comprobaciones de seguridad

Los controles se relacionan con categorías relevantes de OWASP Top 10. No se intentó cubrir toda la lista ni afirmar cumplimiento formal.

| Comprobación | Resultado esperado | Resultado de la revisión |
| --- | --- | --- |
| Inyección SQL en la consulta pública | La entrada no debe permitir recorrer órdenes; debe responder como no encontrada | **Comprobada localmente:** HTTP 404. La consulta usa Eloquent y exige código y contacto. |
| Validación de formulario de contacto | Datos incompletos deben rechazarse sin registrar una solicitud | **Comprobada localmente:** HTTP 422 al enviar `{}`. |
| Protección CSRF | Un POST sin token debe rechazarse | **Comprobada localmente:** HTTP 419. |
| Dependencias PHP | No debe haber avisos de seguridad conocidos en Composer | **Comprobada:** `composer audit` terminó con `No security vulnerability advisories found.` |
| Acceso según rol | Un rol no autorizado no debe abrir el módulo | **Pendiente de prueba manual por sesión.** Las rutas tienen middleware de rol, pero esta revisión no simuló cada cuenta mediante HTTP. |
| XSS en filtros y contenido mostrado | El texto de prueba debe mostrarse escapado, sin ejecutar JavaScript | **Pendiente de prueba manual en navegador.** Blade escapa interpolaciones, pero falta completar la comprobación visual. |
| Límite de peticiones | Consultas y formularios deben limitar intentos repetidos | Los límites están configurados en rutas; **no se midió una secuencia de carga** para verificar el umbral en ejecución. |
| Cabeceras y CSP | El servidor debe emitir cabeceras seguras y una Content Security Policy | El `.htaccess` local define algunas cabeceras. **La CSP no está configurada** y Railway aún no se ha verificado. |
| Minimización de datos públicos | La API debe devolver solo información necesaria | **Pendiente antes de producción:** la respuesta de seguimiento incluye el nombre del paciente, tipo de trabajo e historial, aunque exige código y contacto. Hay que revisar qué campos son indispensables. |

### 3.1 Inyección SQL

Se envió una cadena de prueba a la ruta de consulta pública. El servidor respondió HTTP 404 y no devolvió un listado de órdenes. La respuesta 404 es la respuesta general para una orden no encontrada o un contacto que no coincide; esto evita confirmar si el código existe.

La aplicación construye la búsqueda con Eloquent, que parametriza los valores. La prueba es una comprobación puntual; no demuestra que todas las entradas y consultas de la aplicación sean inmunes a inyección.

### 3.2 Validación y CSRF

Se envió un objeto vacío al formulario de contacto y la API respondió HTTP 422. También se intentó una solicitud POST web sin token CSRF y se obtuvo HTTP 419. Estos resultados indican que las solicitudes incompletas o sin token no se aceptaron en el entorno local.

### 3.3 Dependencias

Se ejecutó `composer audit` después de actualizar las dependencias afectadas. El resultado actual fue: `No security vulnerability advisories found.` Esto cubre los avisos que Composer conoce para las dependencias PHP bloqueadas; no equivale a analizar el código propio ni las dependencias JavaScript.

### 3.4 Pruebas manuales pendientes

Para terminar la revisión antes de publicar, recomendamos hacer estas verificaciones con cuentas de prueba y datos ficticios:

1. **Permisos:** iniciar sesión como Recepción y abrir `/reportes`; se espera HTTP 403. Luego iniciar sesión como Diseño o Técnico y abrir `/ordenes/create`; también se espera HTTP 403. Confirmar que Administración sí accede a reportes.
2. **XSS:** con una sesión de desarrollo abierta, visitar `/clientes?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E`. No debe aparecer una alerta ni ejecutarse el código; el valor debe quedar escapado como texto.
3. **CSRF en navegador:** desde una página autenticada, ejecutar en la consola:
   `fetch(new URL('logout', location.href), { method: 'POST', credentials: 'same-origin' }).then(r => console.log(r.status))`
   Sin token, se espera 419 y la sesión debe seguir abierta.
4. **CORS al desplegar:** comprobar que la API permite el origen exacto del dominio del landing, no cualquier origen. No usar `*` como solución rápida.
5. **Producción:** verificar HTTPS, `APP_DEBUG=false`, cookie de sesión segura y cabeceras del servidor real. No copiar datos reales de pacientes a herramientas públicas.

Para las pruebas locales se puede usar el comando incluido en el README. No se debe ejecutar `migrate:fresh` en producción ni usar las cuentas de demostración allí.

## 4. Optimización de consultas

Ejecutamos `php artisan netsal:diagnostico --limite=20`. El comando revisa índices, ejecuta `EXPLAIN` para consultas representativas y cuenta consultas al cargar órdenes con y sin eager loading.

### 4.1 Comparación N+1

| Escenario | Consultas ejecutadas | Explicación |
| --- | ---: | --- |
| Sin eager loading | 10 | Una consulta inicial y una consulta adicional por cada una de las nueve órdenes. |
| Con eager loading | 2 | Una consulta para órdenes y una para cargar en conjunto sus clientes. |

En esta muestra se redujeron 8 consultas, equivalente a un 80% menos. La comparación cuenta consultas SQL; no debe interpretarse como una reducción medida del 80% en tiempo total de respuesta.

La optimización utiliza eager loading (`with('cliente:id,nombre')`) y selección de columnas. La misma idea evita que el número de consultas crezca una por cada orden al mostrar su cliente.

### 4.2 Planes EXPLAIN observados

| Consulta | `type` | Índice (`key`) | Filas estimadas | Observación |
| --- | --- | --- | ---: | --- |
| Listado de órdenes por estado | `ref` | `ordenes_estado_fecha_ingreso_index` | 1 | Filtra usando índice. |
| Órdenes pendientes por fecha de entrega | `index` | `ordenes_estado_fecha_entrega_index` | 9 | Usa índice; también muestra `Using filesort`. |
| Órdenes atrasadas | `index` | `ordenes_estado_fecha_entrega_index` | 9 | Usa índice y filtra. |
| Directorio de clientes activos | `ref` | `clientes_activo_nombre_index` | 3 | Usa índice compuesto. |
| Inventario con stock bajo | `ALL` | Sin índice | 6 | Recorre seis filas y aplica el filtro. |
| Entregas pendientes por fecha | `ref` | `entregas_confirmado_fecha_index` | 1 | Usa índice compuesto. |

El escaneo completo del inventario afecta una tabla pequeña de seis filas en esta base de desarrollo, así que no representa por sí solo un problema medido. El filtro compara el stock con el stock mínimo; conviene volver a analizarlo si la tabla crece. La consulta de órdenes pendientes usa un índice, pero el optimizador también reporta ordenamiento adicional (`Using filesort`); se debe observar con datos de mayor volumen antes de cambiar índices.

El diagnóstico confirmó además índices para relaciones y filtros frecuentes, como órdenes por estado/fecha, clientes activos por nombre, entregas por confirmación/fecha y consumos por orden. La migración de índices aparece aplicada en la base local.

### 4.3 Otras técnicas presentes

- Eager loading en listados y detalle de órdenes.
- Selección explícita de columnas para reducir datos leídos.
- Scopes para filtros reutilizables, como órdenes pendientes o atrasadas.
- Agregación de indicadores en la base de datos.
- Caché de consultas con invalidación cuando cambian los registros.
- Procesamiento por lotes en el reporte de costos.

No se registraron tiempos antes/después ni se generó una carga masiva de usuarios. Por eso las conclusiones de rendimiento se limitan al conteo de consultas y a los planes `EXPLAIN` de esta base local.

## 5. Conclusiones y pendientes

En las comprobaciones realizadas, Laravel rechazó los payloads inválidos o sin CSRF y la consulta manipulada no mostró otras órdenes. Composer tampoco reportó avisos conocidos en las dependencias PHP. La comparación N+1 confirmó que eager loading reduce el conteo de 10 a 2 consultas para nueve órdenes.

Antes de considerar el sistema listo para producción todavía debemos:

- Completar las pruebas manuales de permisos y XSS con cuentas de prueba.
- Definir y probar una CSP compatible con los scripts y recursos externos usados por el sitio.
- Reducir los datos personales expuestos por el endpoint público de seguimiento.
- Confirmar CORS, cookies seguras y cabeceras en los dominios reales de Railway y del landing.
- No sembrar cuentas de demostración en producción: `DatabaseSeeder` crea usuarios con contraseña `password` y datos ficticios.
- Repetir el análisis de consultas con un volumen de datos representativo y medir tiempos si se requiere comparar latencia.

Por lo tanto, este informe documenta pruebas parciales y mediciones reproducibles; no es una certificación de seguridad ni una garantía de rendimiento bajo carga.

## Anexo: comandos de referencia

Ejecutar desde la carpeta `sistema` en el entorno local:

```powershell
# Analizar índices, planes EXPLAIN y consultas N+1.
php artisan netsal:diagnostico --limite=20

# Comprobar avisos conocidos de las dependencias PHP.
composer audit

# Revisar el estado de las migraciones, sin modificar la base.
php artisan migrate:status
```

La prueba pública de SQLi y la de validación pueden repetirse con los ejemplos del apartado de comprobaciones manuales OWASP en `README.md`. Los resultados de este informe corresponden únicamente al entorno local indicado, no a una instancia pública.
