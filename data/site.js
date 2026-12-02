/* ============================================================
   data/site.js
   TODA la información oficial de NETSAL - Laboratorio Dental Digital.
   ============================================================ */

const landingEnVercel =
  window.location.hostname === "sdg-trabajos-dentales-netsal.vercel.app";
const apiRailway = "https://sdgtrabajosdentalesnetsal-production.up.railway.app";

const site = {
  clinic: "NETSAL - Laboratorio Dental Digital",
  groupTitle: "NETSAL LABORATORIO DENTAL",
  tagline: "Centro de Fresado CAD/CAM & Prótesis Digital",
  phone: "+51 984 900 939",
  phoneDisplay: "984 900 939",
  phoneSecondary: "+51 984 900 939",
  phoneSecondaryDisplay: "984 900 939",
  whatsapp: "51984900939",
  email: "contacto@netsaldental.pe",

  /* ===== Identidad del Laboratorio Dental ===== */
  labName: "NETSAL - Laboratorio Dental Digital",
  labTagline: "Centro de Fresado CAD/CAM & Manufactura Aditiva DMLS",
  labDescription: "Especialistas en el diseño 3D, fresado robótico CAD/CAM de alta precisión y prótesis dental digital para odontólogos, rehabilitadores y clínicas dentales.",
  labAddress: "JR. UNION - C4 (4TO PISO) - Entrada al Molino, Cusco, Perú",
  labPhone: "984 900 939",
  labPhoneFull: "+51 984 900 939",
  labWhatsapp: "https://wa.me/51984900939",
  labSocial: {
    facebook: "https://www.facebook.com/laboratorionetsal/",
    instagram: "https://www.instagram.com/netsal_cusco",
    tiktok: "https://www.tiktok.com/@lab.netsal"
  },
  labServices: [
    "ZIRCONIO MULTICAPA HIGH TRANSLUCENCY",
    "DISILICATO DE LITIO (E.MAX)",
    "PEEK DENTAL & POLÍMEROS 3D",
    "BARRAS FRESADAS EN TITANIO",
    "ESTRUCTURAS DMLS A FUSIÓN LÁSER",
    "GUÍAS QUIRÚRGICAS 3D Y ALINEADORES"
  ],

  /* ===== Acerca del Laboratorio ===== */
  about: {
    history: "NETSAL nació en Cusco como una propuesta pionera para transformar la prótesis dental convencional en un proceso 100% digital, preciso y predecible. Fundado con la visión de equipar al cirujano dentista con tecnología de clase mundial, nos hemos consolidado como el Centro de Fresado CAD/CAM líder en el sur del Perú. Contamos con fresadoras de 5 ejes de última generación, escáneres 3D ultra HD y tecnología de sinterizado metálico DMLS. Durante más de 10 años, hemos colaborado estrechamente con cientos de odontólogos y rehabilitadores orales, garantizando prótesis dentales con sellado marginal óptimo, estética natural y tiempos de entrega récord.",
    mission: "Proveer a la comunidad odontológica de soluciones protésicas y quirúrgicas de alta precisión mediante tecnología CAD/CAM, materiales biocompatibles certificados y una comunicación fluida técnico-clínica que asegure el éxito en cada tratamiento rehabilitador.",
    vision: "Ser el centro de fresado y laboratorio dental digital de referencia nacional, reconocido por su vanguardia tecnológica, innovación constante en manufactura aditiva 3D y la excelencia en el acabado estético artesanal-digital.",
    objectives: [
      "Garantizar el ajuste marginal micrométrico en el 100% de las restauraciones procesadas.",
      "Ofrecer tiempos de respuesta y entrega ultrarrápidos para optimizar la agenda del odontólogo.",
      "Mantener la actualización constante en materiales biocompatibles certificados (Zirconio multicapa, E.max, PEEK, Titanio).",
      "Brindar soporte técnico y asesoría CAD personalizada en casos complejos sobre implantes y cirugía guiada.",
      "Promover la transición al flujo 100% digital en las clínicas dentales socias mediante recepción de archivos .STL."
    ],
    values: [
      { title: "Precisión Micrométrica", desc: "Monitoreo riguroso de calibración en nuestros sistemas CAD/CAM para un sellado marginal hermético." },
      { title: "Innovación Digital", desc: "Inversión continua en escáneres 3D, fresadoras robóticas 5 ejes e impresoras de sinterizado láser metal." },
      { title: "Compromiso de Entrega", desc: "Cumplimiento estricto de plazos para que la consulta y agenda médica de nuestras clínicas socias fluya sin contratiempos." },
      { title: "Calidad Biocompatible", desc: "Empleo exclusivo de bloques cerámicos, resinas y metales grado médico con certificación internacional." },
      { title: "Soporte Técnico Directo", desc: "Diálogo fluido entre el diseñador CAD y el cirujano dentista para planificar cada detalle anatómico." },
      { title: "Trabajo en Equipo B2B", desc: "Somos el aliado tecnológico estratégico del odontólogo para llevar su práctica clínica al siguiente nivel." }
    ]
  },

  mapEmbed: "https://www.google.com/maps?q=Laboratorio+Dental+Digital+NETSAL,+Cusco,+Peru&output=embed",

  schedule: [
    { day: "Lunes a viernes", hours: "8:30 am - 1:00 pm / 3:00 pm - 7:30 pm" },
    { day: "Sábados", hours: "8:30 am - 1:30 pm" },
    { day: "Domingos", hours: "Cerrado" }
  ],
  scheduleFull: [
    "Lunes: 8:30 am - 1:00 pm / 3:00 pm - 7:30 pm",
    "Martes: 8:30 am - 1:00 pm / 3:00 pm - 7:30 pm",
    "Miércoles: 8:30 am - 1:00 pm / 3:00 pm - 7:30 pm",
    "Jueves: 8:30 am - 1:00 pm / 3:00 pm - 7:30 pm",
    "Viernes: 8:30 am - 1:00 pm / 3:00 pm - 7:30 pm",
    "Sábado: 8:30 am - 1:30 pm",
    "Domingo: Cerrado"
  ],

  social: {
    facebook: "https://www.facebook.com/laboratorionetsal/",
    instagram: "https://www.instagram.com/netsal_cusco",
    tiktok: "https://www.tiktok.com/@lab.netsal"
  },

  facebook: {
    lab: {
      name: "NETSAL - Laboratorio Dental Digital",
      url: "https://www.facebook.com/laboratorionetsal/",
      width: "500",
      height: "600"
    }
  },

  /* ===== Hero ===== */
  hero: {
    eyebrow: "Laboratorio Dental Digital & Centro CAD/CAM",
    title: "Prótesis de alta precisión y fresado robótico CAD/CAM",
    accent: "fresado robótico CAD/CAM",
    subtitle:
      "El aliado tecnológico de odontólogos y clínicas dentales. Diseñamos y manufacturamos prótesis en Zirconio multicapa, Disilicato de Litio, Barras de Titanio DMLS y Guías 3D con sellado marginal perfecto.",
    /* Cifras de respaldo: se muestran mientras el sistema no responde.
       Cuando la API pública contesta, main.js las reemplaza por los datos
       reales del laboratorio (ver js/api.js). */
    stats: [
      { value: "24-48h", label: "entrega estándar" },
      { value: "5 ejes", label: "fresado CAD/CAM" },
      { value: "100%", label: "trazabilidad por orden" }
    ]
  },

  /* ===== API pública del sistema Laravel ===== */
  api: {
    /* En Vercel se usa Railway; localmente se conserva la ruta de XAMPP. */
    base: landingEnVercel
      ? apiRailway + "/api/publico"
      : "sistema/public/api/publico",
    timeout: 8000,
    acceso: landingEnVercel
      ? apiRailway + "/login"
      : "sistema/public/login"
  },

  /* ===== Consulta pública de casos ===== */
  consulta: {
    eyebrow: "Consulta de casos",
    title: "Sigue el estado de tu trabajo",
    subtitle:
      "Consulte con el código de la orden y el correo o teléfono con el que está registrado en el laboratorio. También puede ingresar al portal para ver todo su historial.",
    portalTitulo: "Portal del odontólogo",
    portalTexto:
      "Acceda con su usuario institucional para revisar el historial completo de sus trabajos, sus totales y los datos de contacto de sus clínicas.",
    portalNota: "Las cuentas son creadas por el laboratorio al registrar al cliente."
  },

  /* ===== Servicios de Laboratorio ===== */
  services: [
    {
      icon: "cadcam",
      title: "Zirconio Multicapa (CAD/CAM)",
      desc: "Coronas, puentes y restauraciones anatómicas de alta translucidez y máxima resistencia.",
      detail: "Procesamos bloques de Zirconio multicapa grado médico con gradiente de color natural y resistencia flexural superior a 1200 MPa. Mediante escaneo 3D y fresado en 5 ejes, logramos anatomías precisas, puntos de contacto exactos y sellado marginal libre de desajustes."
    },
    {
      icon: "sparkle-tooth",
      title: "Disilicato de Litio (E.max)",
      desc: "Carillas estéticas ultra finas, inlays, onlays y coronas de máxima biocompatibilidad.",
      detail: "Ofrece la máxima translucidez y mimetismo estético para el sector anterior. Manufacturado por prensado digital o fresado de precisión. Ideal para carillas mínimamente invasivas y restauraciones individuales con alta integración óptica."
    },
    {
      icon: "implant",
      title: "Barras de Titanio & Estructuras DMLS",
      desc: "Sinterizado por fusión láser en titanio y fresado de barras para prótesis híbridas y All-on-X.",
      detail: "Estructuras metálicas fabricadas mediante manufactura aditiva DMLS (Direct Metal Laser Sintering) o fresado robótico. Garantizan un pasivado neutro sobre implantes dentales, eliminando tensiones mecánicas y asegurando durabilidad clínica extrema."
    },
    {
      icon: "guide",
      title: "Guías Quirúrgicas 3D",
      desc: "Planificación digital de cirugías de implantes con guías impresas en resina biocompatible.",
      detail: "Integramos archivos DICOM de tomografía CBCT con escaneos intraorales (.STL) para planificar la posición ideal del implante. Diseñamos e imprimimos guías quirúrgicas estériles y autoclavables para cirugías guiadas y seguras."
    },
    {
      icon: "tooth",
      title: "PEEK Dental & Polímeros 3D",
      desc: "Subestructuras ultraligeras libres de metal, aditamentos y prótesis de alto rendimiento.",
      detail: "El PEEK (Poliéter Éter Cetona) posee un módulo de elasticidad idéntico al hueso humano, ideal para pacientes con alergias a metales o prótesis sobre implantes que requieren amortiguación masticatoria."
    },
    {
      icon: "braces",
      title: "Alineadores & Placas Miorelajantes",
      desc: "Setup virtual de ortodoncia, modelos 3D y termoconformado de precisión.",
      detail: "Desarrollamos el planeamiento digital de movimientos dentales paso a paso. Proporcionamos impresiones de modelos en resina 3D y termoconformado de placas de bruxismo y alineadores transparentes de alta transparencia."
    }
  ],

  /* ===== Flujo de Trabajo Digital ===== */
  workflow: [
    {
      step: "01",
      title: "Recepción del Caso (.STL / Modelo)",
      desc: "Envíanos los archivos de tu escáner intraoral (.STL, .PLY, .OBJ) vía WhatsApp/web o coordinamos el recojo de tu impresión física."
    },
    {
      step: "02",
      title: "Diseño CAD 3D Personalizado",
      desc: "Nuestros diseñadores dentales certificados modelan la prótesis en Exocad / 3Shape respetando tu oclusión y margen gingival."
    },
    {
      step: "03",
      title: "Manufactura CAM 5 Ejes / DMLS",
      desc: "Fresamos robóticamente en zirconio, e.max o sinterizamos metálicamente en titanio con calibración submilimétrica."
    },
    {
      step: "04",
      title: "Caracterización & Control de Calidad",
      desc: "Maestros ceramistas aplican maquillaje y textura natural. Inspeccionamos el sellado marginal bajo microscopio óptico."
    },
    {
      step: "05",
      title: "Despacho & Entrega Puntual",
      desc: "Despachamos la prótesis esterilizada en empaque protector directamente a tu clínica u odontograma listo para cementación."
    }
  ],

  whyUs: [
    {
      icon: "check",
      title: "Ajuste Pasivo Micrométrico",
      desc: "Calibración constante de ejes CAD/CAM para garantizar un sellado marginal perfecto sin retoques en sillón."
    },
    {
      icon: "check",
      title: "Flujo 100% Digital",
      desc: "Compatibilidad nativa con todos los escáneres intraorales del mercado (.STL, .PLY, .OBJ)."
    },
    {
      icon: "check",
      title: "Materiales 100% Certificados",
      desc: "Bloques cerámicos y metales biocompatibles con certificación internacional (Ivoclar, Zirkonzahn, Vita)."
    },
    {
      icon: "check",
      title: "Tiempos de Entrega Rápida",
      desc: "Entregas estándar en 24-48 horas y servicio express para emergencias clínicas."
    },
    {
      icon: "check",
      title: "Asesoría Técnica Directa",
      desc: "Comunicación directa entre el odontólogo y el diseñador CAD / maestro ceramista para cada caso."
    },
    {
      icon: "check",
      title: "Garantía de Fábrica",
      desc: "Respaldamos todas nuestras restauraciones con garantía por escrito en estructura y material."
    }
  ],

  /* ===== Equipos y tecnología ===== */
  equipment: [
    {
      icon: "cadcam",
      title: "Fresadoras Robóticas de 5 Ejes",
      desc: "Maquinaria de fresado en húmedo y seco para zirconio, disilicato de litio, PMMA y PEEK con precisión de micras."
    },
    {
      icon: "scanner",
      title: "Escáneres de Laboratorio 3D Ultra HD",
      desc: "Captura de modelos físicos y troqueles con sensores de altísima resolución para modelado CAD 3D sin margen de error."
    },
    {
      icon: "laser",
      title: "Sinterizado de Metal DMLS (Impresión 3D Metal)",
      desc: "Fusión por láser de polvo de titanio y cromo-cobalto para estructuras complejas y barras sobre implantes."
    },
    {
      icon: "tomography",
      title: "Hornos de Sinterizado de Alta Temperatura",
      desc: "Ciclos térmicos programados por microprocesador para máxima densidad molecular y translucidez del zirconio."
    },
    {
      icon: "design",
      title: "Software CAD de Vanguardia (Exocad / 3Shape)",
      desc: "Estaciones de trabajo de diseño digital con bibliotecas anatómicas actualizadas y módulos de Smile Design."
    },
    {
      icon: "guide",
      title: "Impresoras 3D de Resina Médica SLA/DLP",
      desc: "Impresión de guías quirúrgicas estériles, modelos de estudio y placas miorelajantes de alta definición."
    }
  ],

  /* ===== Marcas Reconocidas ===== */
  brands: [
    { name: "Zirkonzahn", category: "Sistemas CAD/CAM & Zirconio" },
    { name: "Ivoclar Vivadent", category: "Disilicato de Litio E.max" },
    { name: "3Shape", category: "Escaneo y Software CAD" },
    { name: "BEGO", category: "Sinterizado Láser DMLS & Resinas" },
    { name: "VITA", category: "Cerámicas & Guías de Color" },
    { name: "Exocad", category: "Diseño Dental 3D" },
    { name: "Straumann", category: "Aditamentos CAD/CAM Implantes" },
    { name: "Amann Girrbach", category: "Fresado de Precisión" }
  ],

  /* ===== Portafolio de Casos Protésicos ===== */
  gallery: [
    { category: "zirconio", tag: "Zirconio Multicapa", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=600&fit=crop", video: "", link: "" },
    { category: "disilicato", tag: "Carillas E.max", img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=600&fit=crop", video: "", link: "" },
    { category: "guias", tag: "Guías Quirúrgicas 3D", img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=600&fit=crop", video: "", link: "" },
    { category: "barras", tag: "Barras Titanio DMLS", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=600&fit=crop", video: "", link: "" },
    { category: "zirconio", tag: "Coronas Anatómicas", img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=600&fit=crop", video: "", link: "" },
    { category: "disilicato", tag: "Inlays / Onlays E.max", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=600&fit=crop", video: "", link: "" }
  ],

  /* ===== Testimonios de Odontólogos y Clínicas Socias ===== */
  testimonials: [
    {
      quote:
        "El ajuste marginal en las coronas de Zirconio Multicapa de NETSAL es sencillamente impecable. Mis tiempos de prueba en sillón se han reducido drásticamente.",
      name: "Dr. Manuel Torres",
      role: "Especialista en Rehabilitación Oral",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=96&h=96&fit=crop"
    },
    {
      quote:
        "Trabajar mis casos de prótesis sobre implantes con sus barras de titanio DMLS me da total tranquilidad. La pasividad y el sellado son de nivel internacional.",
      name: "Dra. Lucía Mendoza",
      role: "Cirujana Implantóloga",
      photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=96&h=96&fit=crop"
    },
    {
      quote:
        "Enviar mis archivos .STL por WhatsApp y recibir las prótesis con su caracterización estética exacta ha optimizado el flujo de trabajo de toda mi clínica.",
      name: "Dr. Roberto Farfán",
      role: "Director de Clínica Dental",
      photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=96&h=96&fit=crop"
    }
  ],

  /* ===== Programa de Apoyo para Adultos Mayores ===== */
  seniorProgram: {
    eyebrow: "Compromiso Social NETSAL",
    title: "Programa de Apoyo para Adultos Mayores",
    subtitle: "En NETSAL creemos que la edad no debe ser un impedimento para cuidar tu salud bucal. Por eso, hemos creado un Programa de Apoyo para Adultos Mayores, pensado para facilitar el acceso a tratamientos odontológicos de calidad.",
    description: "Queremos que nuestros pacientes adultos mayores puedan recibir la atención odontológica que necesitan sin que el aspecto económico sea una barrera.",
    benefits: [
      {
        icon: "card",
        title: "Facilidades de Pago",
        desc: "Accede a tratamientos dentales con facilidades de pago diseñadas para que el costo no sea un impedimento."
      },
      {
        icon: "wallet",
        title: "Financiamiento a tu Medida",
        desc: "Opciones de financiamiento adaptadas según las necesidades y posibilidades de cada paciente."
      },
      {
        icon: "plan",
        title: "Planes de Pago Accesibles",
        desc: "Planes de pago accesibles y flexibles para tratamientos seleccionados en nuestro laboratorio."
      },
      {
        icon: "help",
        title: "Atención Personalizada",
        desc: "Atención personalizada y orientación para encontrar la alternativa más conveniente para cada caso."
      },
      {
        icon: "gift",
        title: "Beneficios Especiales",
        desc: "Beneficios especiales para adultos mayores en tratamientos participantes del programa."
      }
    ],
    commitment: "Queremos que nuestros pacientes adultos mayores puedan recibir la atención dental que necesitan sin que el aspecto económico sea una barrera. Consulta con nuestro equipo las opciones disponibles y encuentra la alternativa de pago que mejor se adapte a ti. Tu salud dental es nuestra prioridad.",
    cta: {
      text: "Consulta las opciones disponibles",
      whatsapp: "Hola NETSAL, deseo información sobre el Programa de Apoyo para Adultos Mayores."
    }
  },

  /* ===== Preguntas Frecuentes ===== */
  faq: [
    {
      q: "¿Qué formatos de archivos digitales aceptan para recepcionar casos?",
      a: "Aceptamos archivos en formatos universales .STL, .PLY y .OBJ exportados desde cualquier escáner intraoral del mercado (3Shape, Medit, iTero, Sirona, Carestream, etc.)."
    },
    {
      q: "¿Cómo solicito el recojo de impresiones físicas o modelos de yeso?",
      a: "Puedes coordinar el recojo directo en tu clínica dentro de Cusco a través de nuestro WhatsApp 984 900 939 o llamando a nuestras líneas de atención."
    },
    {
      q: "¿Cuál es el tiempo promedio de elaboración de una prótesis CAD/CAM?",
      a: "El tiempo estándar para restauraciones unitarias o puentes de Zirconio y Disilicato de Litio es de 24 a 48 horas laborables. Para estructuras sobre implantes complejas el tiempo es de 3 a 4 días con pruebas intermedias."
    },
    {
      q: "¿Brindan asistencia y comunicación directa con el diseñador CAD?",
      a: "Sí, mantenemos comunicación directa vía WhatsApp o llamada con nuestros diseñadores CAD para revisar el encerado diagnóstico digital, perfiles de emergencia y selección de color."
    },
    {
      q: "¿Qué garantía ofrecen en sus restauraciones?",
      a: "Todas nuestras restauraciones fresadas en CAD/CAM cuentan con garantía escrita de material y ajuste estético, respaldadas por certificados de trazabilidad de insumos primarios."
    }
  ]
};