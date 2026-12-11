/**
 * Productos propios que se muestran en «Mis Productos» del portafolio
 * (`HomeShowcase`), con su pantalla de detalle (`ProductoDetalle`).
 *
 * La tarjeta muestra solo lo esencial (portada, nombre, una descripción corta y
 * el stack); lo demás vive en el detalle. Los productos con `capturas` abren
 * esa pantalla y las imágenes salen de `public/productos/`, tomadas de las apps
 * reales (ver `scripts/capturas/README.md`).
 */

/** Una pantalla del producto, con el texto que la describe. */
export interface CapturaProducto {
  /** Ruta pública de la imagen. */
  src: string;
  /** Qué muestra esa pantalla (se usa como pie en la pantalla de detalle). */
  titulo: string;
}

/** Fila de la ficha técnica: etiqueta y valor. */
export interface DatoTecnico {
  /** Nombre del dato (p. ej. «Plataformas»). */
  etiqueta: string;
  /** Valor del dato. */
  valor: string;
}

/** Producto del portafolio. */
export interface Producto {
  /** Identificador estable (clave de React y ancla). */
  id: string;
  /** Nombre del producto. */
  nombre: string;
  /** Etiqueta corta: tipo de producto. */
  tipo: string;
  /** Descripción corta, para la tarjeta. */
  descripcion: string;
  /** Descripción larga, para la pantalla de detalle. */
  detalle?: string;
  /** Qué resuelve, en puntos (solo en el detalle). */
  caracteristicas?: string[];
  /** Tecnologías principales (se muestran en la tarjeta). */
  stack: string[];
  /** Datos técnicos, solo en el detalle. */
  ficha?: DatoTecnico[];
  /** Enlace público. Se omite en productos cuyo repositorio no es público. */
  enlace?: string;
  /** Texto del enlace. */
  enlaceTexto?: string;
  /** Nota al pie del detalle (p. ej. de dónde salen las capturas). */
  nota?: string;
  /** Clases Tailwind del degradado (literales, para que Tailwind las vea). */
  gradiente: string;
  /** Ícono del producto. */
  icono:
    | "desktop"
    | "terminal"
    | "layers"
    | "check"
    | "mobile"
    | "scissors"
    | "clock"
    | "money"
    | "bag"
    | "school";

  /** Capturas de la app real. Sin capturas no hay pantalla de detalle. */
  capturas?: CapturaProducto[];
}

export const PRODUCTOS: Producto[] = [
  {
    id: "axzy-ui-system",
    nombre: "AXZY UI System",
    tipo: "Librería",
    descripcion:
      "Librería de componentes React con Tailwind CSS v4. Más de 50 componentes enterprise con theming en runtime, TypeScript nativo y accesibilidad.",
    stack: ["React", "TypeScript", "Tailwind CSS v4", "npm"],
    enlace: "#ui-system",
    enlaceTexto: "Ver proyecto",
    gradiente: "from-primary-500 to-purple-500",
    icono: "layers",
  },
  {
    id: "checkapp",
    nombre: "CheckApp",
    tipo: "Web + app móvil",
    descripcion:
      "Plataforma de operación para empresas de seguridad: rondas con QR y GPS, evidencia multimedia, control de accesos y reportes en vivo, con una app que funciona sin señal.",
    detalle:
      "Conecta a administración, jefes de turno, guardias y residentes en una sola operación. El guardia escanea el QR físico de cada punto y la app valida ubicación, hora y evidencia (fotos y notas de voz); si no hay señal, todo se guarda en el teléfono y se sincroniza solo al volver la red. La consola web centraliza el monitoreo en vivo —rondas, guardias, incidencias y alertas de rondas estancadas—, los puntos de control, residentes y pases, la bitácora de accesos, vehículos, avisos y la cobranza, con una auditoría cronológica lista para el cliente.",
    caracteristicas: [
      "Rondas con QR + GPS: no se puede marcar un punto sin estar ahí.",
      "Modo offline: escaneo, evidencias e incidencias sin internet, con botón Sync y sin duplicados.",
      "Monitoreo en vivo: rondas activas y estancadas, guardias en turno, cobertura de rutas e incidencias.",
      "Control de accesos: residentes, pases QR, vehículos y bitácora de entradas y salidas con evidencia.",
      "Finanzas y morosidad, avisos a la comunidad, mantenimiento y entrega de turno.",
    ],
    stack: ["React Native", "React", "Express", "Prisma", "Ably", "AXZY UI System"],
    ficha: [
      { etiqueta: "Interfaces", valor: "Consola web y app móvil, conectadas a la misma operación" },
      { etiqueta: "Roles", valor: "Administración, jefe de turno, guardia y residente" },
      { etiqueta: "Rondas", valor: "Rutas secuenciales con QR físico, validación GPS y evidencia multimedia" },
      { etiqueta: "Sin señal", valor: "Offline-first con sincronización automática (v2.1)" },
      { etiqueta: "Accesos", valor: "Residentes, pases QR, vehículos y bitácora con evidencia" },
      { etiqueta: "Estado", valor: "En línea en checkapp.axzy.dev" },
    ],
    nota: "Pantallas actuales publicadas en checkapp.axzy.dev: la landing, el monitoreo en vivo, la bitácora de accesos y la app del guardia.",
    enlace: "https://checkapp.axzy.dev/",
    enlaceTexto: "Abrir CheckApp",
    gradiente: "from-emerald-500 to-cyan-500",
    icono: "check",
    capturas: [
      { src: "/productos/checkapp-landing.webp", titulo: "Landing: rondas con QR y GPS, offline + sync" },
      { src: "/productos/checkapp-monitoreo.webp", titulo: "Monitoreo en vivo: rondas, guardias, incidencias y alertas" },
      { src: "/productos/checkapp-accesos.webp", titulo: "Bitácora de accesos: cada entrada y salida con su evidencia" },
      { src: "/productos/checkapp-app-guardia.webp", titulo: "App del guardia: su ronda, accesos rápidos y Sync" },
    ],
  },
  {
    id: "agente-puerto-nuevo",
    nombre: "Agente Puerto Nuevo",
    tipo: "App de escritorio",
    descripcion:
      "App de escritorio que instala, actualiza y respalda Puerto Nuevo con clics: revisa Git y Docker, arma el .env y vigila el sistema desde la bandeja.",
    detalle:
      "Acompaña al sistema Puerto Nuevo en la computadora del cliente. En la primera ejecución revisa que estén Git, Docker, Docker Compose y curl (y WSL en Windows), avisa qué descargar si falta algo, baja el repositorio, genera el .env con las claves y corre la instalación mostrando el avance paso a paso. Después queda en la bandeja del sistema: si el API deja de responder avisa, y si el equipo arrancó con la sesión lo reinicia solo. Está pensada para gente que no usa la terminal.",
    caracteristicas: [
      "Asistente de 4 pasos: herramientas, descarga, configuración e instalación.",
      "Panel con actualizar, abrir la web, direcciones de red con QR y espacio en disco.",
      "Bandeja del sistema con el estado en vivo (/api/v1/health cada 15 s) y arranque con la sesión.",
      "Respaldos de la base de datos y paquete de soporte en un .zip.",
      "Instaladores .exe, .dmg y .AppImage; los pasos viven en los scripts del repo, así que un git pull los actualiza sin reinstalar la app.",
    ],
    stack: ["Electron", "React", "TypeScript", "Tailwind CSS v4", "AXZY UI System"],
    ficha: [
      { etiqueta: "Plataformas", valor: "Windows, macOS y Linux" },
      { etiqueta: "Instaladores", valor: ".exe (NSIS x64), .dmg (arm64 y x64) y .AppImage (x64)" },
      { etiqueta: "Versión", valor: "1.1.0" },
      { etiqueta: "Base", valor: "Electron + React 19 + Tailwind CSS v4" },
      { etiqueta: "Interfaz", valor: "Componentes de AXZY UI System" },
      { etiqueta: "Monitoreo", valor: "Consulta /api/v1/health cada 15 s desde la bandeja" },
      { etiqueta: "Lógica", valor: "Scripts del repo (actualizar.sh, respaldar.sh, operar.sh): un git pull actualiza los pasos" },
      { etiqueta: "Alcance", valor: "Instalación, actualización, respaldos, relojes checadores y soporte" },
    ],
    nota: "Capturas de la aplicación en ejecución: el asistente de instalación, el panel de inicio y los ajustes.",
    gradiente: "from-primary-500 to-cyan-500",
    icono: "desktop",
    capturas: [
      { src: "/productos/agente-asistente.webp", titulo: "Asistente: revisa las herramientas y dice qué falta" },
      { src: "/productos/agente-inicio.webp", titulo: "Inicio: actualizar, abrir la web y direcciones de red" },
      { src: "/productos/agente-ajustes.webp", titulo: "Ajustes: herramientas, configuración y soporte" },
    ],
  },
  {
    id: "axzy-http-cli",
    nombre: "axzy",
    tipo: "CLI + TUI",
    descripcion:
      "Cliente HTTP para la terminal: una alternativa a Postman que guarda los requests como YAML versionable. Un binario en Rust con TUI y comandos para CI.",
    detalle:
      "Pensado para vivir en la terminal, al lado del código. Cada request es un archivo YAML dentro de .http/, así que se versiona en git y se revisa como cualquier otro archivo; la TUI de tres paneles sirve para explorar, editar y ejecutar, y los mismos comandos funcionan en CI: si un assert falla, el proceso termina con exit code 1. Es un único binario en Rust, sin runtime ni dependencias extra.",
    caracteristicas: [
      "Requests en YAML dentro de .http/, uno por archivo y organizados en carpetas: se revisan en git como cualquier código.",
      "Ambientes con variables {{var}} y secretos guardados en el keychain del sistema.",
      "Asserts, capturas con JSONPath y runner de carpetas; exit code 1 si algo falla, ideal para CI.",
      "Import desde Swagger/OpenAPI (incluso desde la página de Swagger UI), Postman, Insomnia y curl.",
      "TUI de tres paneles (Collections · Request · Response) con navegación estilo vim y 9 temas.",
    ],
    stack: ["Rust", "ratatui", "crossterm", "reqwest", "GitHub Actions"],
    ficha: [
      { etiqueta: "Binario", valor: "Único, en Rust (rust-version 1.88)" },
      { etiqueta: "Instalación", valor: "curl | sh, PowerShell o cargo install" },
      { etiqueta: "Requests", valor: "YAML en .http/, uno por archivo" },
      { etiqueta: "Ambientes", valor: "Variables {{var}} y secretos en el keychain del sistema" },
      { etiqueta: "TUI", valor: "ratatui + crossterm: 3 paneles, comandos estilo vim y 9 temas" },
      { etiqueta: "CI", valor: "Runner de carpetas con exit code 1 si un assert falla" },
      { etiqueta: "Import", valor: "Swagger/OpenAPI, Postman, Insomnia y curl" },
      { etiqueta: "Licencia", valor: "MIT" },
    ],
    nota: "Capturas de la TUI y la CLI reales, ejecutando un request contra una API local.",
    enlace: "https://github.com/maag070208/AXZY_HTTP_CLIENT_TERMINAL",
    enlaceTexto: "Ver el repositorio",
    gradiente: "from-purple-500 to-fuchsia-500",
    icono: "terminal",
    capturas: [
      { src: "/productos/axzy-tui.webp", titulo: "TUI: colección, request y respuesta JSON en tres paneles" },
      { src: "/productos/axzy-auth.webp", titulo: "Auth y respuesta en la misma pantalla" },
      { src: "/productos/axzy-cli.webp", titulo: "CLI: corre el request y reporta cada assert" },
    ],
  },
  {
    id: "axzy-barber",
    nombre: "AXZY Barber",
    tipo: "SaaS",
    descripcion:
      "Plataforma para barberías: los clientes agendan y pagan en la web, y dueños y barberos administran la agenda, los cobros y los clientes desde la app.",
    detalle:
      "Una barbería se registra, pone su pin en el mapa y queda en el directorio. Sus clientes la encuentran por ciudad o cercanía, eligen servicio, barbero y horario, y pagan con Mercado Pago o en efectivo; reciben su ticket con QR y un recordatorio unas horas antes. Del otro lado, dueños y barberos llevan la agenda del día, los cobros, las inasistencias, promociones y membresías desde una app multiplataforma. El acceso es con el celular (código por SMS) o con Google.",
    caracteristicas: [
      "Directorio de barberías por ciudad y cercanía, con mapa y página pública de cada barbería.",
      "Reserva en tres pasos: servicio, barbero y horario, con pago en línea (Mercado Pago) o en efectivo.",
      "Ticket de la cita con QR, confirmación, cancelación y recordatorio por correo.",
      "App del personal: agenda, cobros, clientes, inasistencias, promociones y membresías.",
      "Entrada con código por SMS o con Google; tema claro y oscuro en toda la web.",
    ],
    stack: ["Go", "Kotlin Multiplatform", "React", "PostgreSQL", "Mercado Pago", "AXZY UI System"],
    ficha: [
      { etiqueta: "API", valor: "Go (chi + pgx + goose) sobre PostgreSQL, en Railway" },
      { etiqueta: "App del personal", valor: "Kotlin Multiplatform + Compose Multiplatform (Android e iOS)" },
      { etiqueta: "Web de clientes", valor: "React con componentes de AXZY UI System" },
      { etiqueta: "Pagos", valor: "Mercado Pago (Checkout Pro) con webhook firmado, o efectivo" },
      { etiqueta: "Avisos", valor: "Códigos por SMS y correos transaccionales con Resend" },
      { etiqueta: "Estado", valor: "En línea en barber.axzy.dev" },
    ],
    nota: "Capturas actuales de barber.axzy.dev: portada, directorio y la página de la barbería de demostración.",
    enlace: "https://barber.axzy.dev/",
    enlaceTexto: "Abrir AXZY Barber",
    gradiente: "from-amber-500 to-orange-600",
    icono: "scissors",
    capturas: [
      { src: "/productos/barber-inicio.webp", titulo: "Portada para dueños: cobrado, clientes que regresan y faltas evitadas" },
      { src: "/productos/barber-directorio.webp", titulo: "Directorio: barberías por nombre, colonia o ubicación" },
      { src: "/productos/barber-barberia.webp", titulo: "Página de la barbería: servicios, barberos y reserva en línea" },
    ],
  },
  {
    id: "checklab",
    nombre: "CheckLab",
    tipo: "App web",
    descripcion:
      "Sistema de RH y registro de jornada: checadas desde relojes y teletrabajo, asistencia, horarios, tiempo extra y prenómina, pensado para el registro electrónico de 2027.",
    detalle:
      "Nació del módulo de Recursos Humanos de un ERP y se separó como producto propio, multi-empresa. Junta en un solo lugar el expediente del personal, los relojes checadores y el teletrabajo: cada checada queda registrada sin poder alterarse, cualquier corrección deja quién, cuándo y por qué, y el trabajador puede revisar su propia jornada. Sobre esos registros calcula retardos, faltas y horas extra según el horario de cada persona, y arma la prenómina.",
    caracteristicas: [
      "Inicio con la asistencia del día: a tiempo, con retardo y sin llegar.",
      "Relojes checadores con sincronización, roster y diferencias por persona.",
      "Mi jornada: el trabajador registra y revisa su propio día, también en teletrabajo.",
      "Horarios por persona, aprobación de tiempo extra y prenómina.",
      "Expediente del personal, departamentos, roles, auditoría y notificaciones.",
    ],
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "React", "AXZY UI System"],
    ficha: [
      { etiqueta: "API", valor: "Express + Prisma sobre PostgreSQL" },
      { etiqueta: "Web", valor: "React + Vite con componentes de AXZY UI System" },
      { etiqueta: "Clientes", valor: "Multi-empresa: cada cliente ve solo a su personal" },
      { etiqueta: "Registros", valor: "Checadas de solo escritura, con historial de correcciones y export con SHA-256" },
      { etiqueta: "Tiempo real", valor: "Avisos con Ably" },
      { etiqueta: "Estado", valor: "En línea en checklab.axzy.dev" },
    ],
    nota: "Pantallas actuales publicadas en checklab.axzy.dev, con la empresa de demostración.",
    enlace: "https://checklab.axzy.dev/",
    enlaceTexto: "Abrir CheckLab",
    gradiente: "from-emerald-500 to-teal-600",
    icono: "clock",
    capturas: [
      { src: "/productos/checklab-landing.webp", titulo: "Landing: checada web, app o reloj Hikvision" },
      { src: "/productos/checklab-prenomina.webp", titulo: "Pre-nómina: horas, horas extra, faltas y costo de plantilla por semana" },
      { src: "/productos/checklab-asistencia.webp", titulo: "Asistencia semanal con entradas, salidas y retardos" },
      { src: "/productos/checklab-mi-jornada.webp", titulo: "Mi jornada: las checadas del día con su ubicación" },
    ],
  },
  {
    id: "tacomanda",
    nombre: "Tacomanda",
    tipo: "App Android",
    descripcion:
      "Comandas para taquerías sin internet: la mesera toma la orden en su teléfono y la cocina la ve al instante en otro, conectados por la red WiFi local.",
    detalle:
      "La mesera abre cuentas por mesa, toca los productos (cada toque suma uno), divide la preparación cuando hace falta («2 con cebolla, 2 sin») y envía a cocina. La cocina es un monitor pasivo: un ticket por mesa que cambia de color según la espera, sin que el taquero toque nada. Los cobros admiten efectivo o transferencia y pagos parciales. Todo funciona sin internet; solo la activación de la cocina, con un QR, necesita conexión.",
    caracteristicas: [
      "Dos roles en dos teléfonos que se hablan por la red WiFi local, sin servidor.",
      "Monitor de cocina con color por espera: verde, amarillo, rojo y rojo con pulso.",
      "Dividir preparación: cada grupo con sus modificaciones y su nota.",
      "Cobro en efectivo o transferencia, con pagos parciales y Deshacer.",
      "Activación de la licencia con QR (CameraX + ZXing, sin Google Play Services).",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android", "CameraX"],
    ficha: [
      { etiqueta: "Plataforma", valor: "Android" },
      { etiqueta: "Conexión", valor: "Red WiFi local entre los teléfonos; internet solo para la licencia" },
      { etiqueta: "Licencia", valor: "Activación por QR y consulta periódica, con ventana sin internet" },
      { etiqueta: "Escáner", valor: "CameraX + ZXing core, con respaldo de código manual" },
      { etiqueta: "Distribución", valor: "APK firmado por cliente" },
      { etiqueta: "Sitio", valor: "En línea en tacomanda.com" },
    ],
    nota: "Capturas de la app en el emulador: cocina, cuentas abiertas y dividir preparación.",
    enlace: "https://tacomanda.com/",
    enlaceTexto: "Abrir Tacomanda",
    gradiente: "from-orange-500 to-red-500",
    icono: "mobile",
    capturas: [
      { src: "/productos/tacomanda-cocina.webp", titulo: "Cocina: un ticket por mesa, con color por tiempo de espera" },
      { src: "/productos/tacomanda-cuentas.webp", titulo: "Cuentas abiertas por mesa, con pago parcial" },
      { src: "/productos/tacomanda-dividir.webp", titulo: "Dividir preparación con sus propias modificaciones" },
    ],
  },
  {
    id: "urban-stile",
    nombre: "URBAN STILE",
    tipo: "E-commerce",
    descripcion:
      "Tienda en línea de ropa y tenis urbanos: catálogo con tallas, carrito, pago con Mercado Pago, entregas locales y un panel de administración completo.",
    detalle:
      "Hecha para una tienda de Tijuana. El cliente entra con su celular o con Google, arma su carrito por talla y color, elige envío local, punto medio o recoger en tienda —con su pin en el mapa si quiere— y paga con Mercado Pago. El panel recibe los pedidos en tiempo real y el cliente ve cambiar el estado del suyo sin recargar. Desde el panel se administran productos, variantes y stock, categorías, la portada, cupones y reseñas.",
    caracteristicas: [
      "Catálogo con filtros y variantes por talla y color, con aviso de stock bajo.",
      "Pago con Checkout Pro de Mercado Pago; celular verificado antes de pagar.",
      "Entregas: envío local, punto medio o recoger en tienda, con pin en el mapa.",
      "Pedidos en tiempo real con Ably, en el panel y en la cuenta del cliente.",
      "Panel: productos, categorías, portada, cupones, reseñas, clientes y ajustes.",
    ],
    stack: ["Go", "React", "PostgreSQL", "Mercado Pago", "Tailwind CSS v4"],
    ficha: [
      { etiqueta: "API", valor: "Go (chi + pgx + goose + sqlc) sobre PostgreSQL" },
      { etiqueta: "Web", valor: "React 19 + Vite + TypeScript + Tailwind CSS v4: tienda y panel /admin" },
      { etiqueta: "Pagos", valor: "Mercado Pago Checkout Pro, con la cuenta de la tienda" },
      { etiqueta: "Acceso", valor: "Código por SMS o Google" },
      { etiqueta: "Tiempo real", valor: "Ably para pedidos nuevos y cambios de estado" },
    ],
    nota: "Capturas de la tienda con el catálogo de demostración y del panel de administración.",
    gradiente: "from-orange-500 to-amber-500",
    icono: "bag",
    capturas: [
      { src: "/productos/urbanstile-tienda.webp", titulo: "Portada de la tienda" },
      { src: "/productos/urbanstile-catalogo.webp", titulo: "Catálogo con filtros" },
      { src: "/productos/urbanstile-panel.webp", titulo: "Panel: ventas, pedidos por atender y stock bajo" },
    ],
  },
  {
    id: "cyc-erp",
    nombre: "CYC ERP",
    tipo: "Sistema escolar",
    descripcion:
      "Sistema de gestión escolar de punta a punta: alumnos, expediente y kardex, grupos, calificaciones, colegiaturas, exámenes en línea, asistencia e indicadores.",
    detalle:
      "Administra una institución educativa completa: altas, bajas y reingresos de alumnos con su expediente documental y kardex, cursos, grupos e inscripciones, calificaciones, colegiaturas y pagos, exámenes en línea, asistencia y avisos. El tablero de inicio cruza todo en indicadores por ciclo, nivel, curso y grupo: alumnos inscritos, ocupación de grupos, promedio general, adeudo vencido e ingresos contra gastos. Los permisos combinan roles dinámicos con reglas por atributo, y cada acción queda en bitácora.",
    caracteristicas: [
      "Alumnos con expediente documental, kardex, bajas y reingresos.",
      "Cursos, grupos con horario y cupo, inscripciones y calificaciones.",
      "Cobranza: cargos por concepto, colegiaturas, recargos, pagos y planes de pago.",
      "Exámenes en línea, asistencia, notificaciones y migración de históricos por CSV.",
      "Indicadores ejecutivos e ingresos contra gastos por ciclo escolar.",
    ],
    stack: ["Express", "Prisma", "PostgreSQL", "React", "Redux Toolkit", "AXZY UI System", "Playwright"],
    ficha: [
      { etiqueta: "API", valor: "Express 4 + TypeScript + Prisma + PostgreSQL + Zod" },
      { etiqueta: "Web", valor: "React 19 + Vite + Redux Toolkit con AXZY UI System" },
      { etiqueta: "Acceso", valor: "JWT con refresh rotado; RBAC dinámico + alcances + ABAC, con bitácora" },
      { etiqueta: "Pruebas", valor: "Playwright: unitarias, de contrato y de navegador en CI" },
      { etiqueta: "Idiomas", valor: "Español e inglés" },
      { etiqueta: "Estado", valor: "En producción para un instituto técnico" },
    ],
    nota: "Capturas del sistema en producción con los datos de demostración: inicio, cobranza y grupos.",
    gradiente: "from-indigo-500 to-primary-600",
    icono: "school",
    capturas: [
      { src: "/productos/cyc-inicio.webp", titulo: "Inicio: indicadores del ciclo e ingresos contra gastos" },
      { src: "/productos/cyc-cobranza.webp", titulo: "Cobranza: cargos, pagos y conceptos de cobro" },
      { src: "/productos/cyc-grupos.webp", titulo: "Grupos: curso, profesor, horario y cupo" },
    ],
  },
  {
    id: "cuotas",
    nombre: "Cuotas",
    tipo: "App web",
    descripcion:
      "Control de cobranza a pagos: cuentas por cliente con enganche y plan semanal, catorcenal o mensual, calendario de cobros, vencidos y recordatorios automáticos.",
    detalle:
      "Lleva quién le debe al negocio y cuánto. Una cuenta junta los productos del catálogo que se le asignan a un cliente, el enganche y el plan de pagos; al crearla se generan las cuotas. Los pagos se aplican a las cuotas más antiguas primero, con abonos parciales, y la cuenta se bloquea durante la captura para que dos registros simultáneos no se pisen. Una vez al día manda recordatorios antes, el día y después del vencimiento por correo, SMS o WhatsApp, sin duplicar avisos aunque el proceso corra dos veces. El cliente tiene su propio portal con saldo, próximo pago y calendario.",
    caracteristicas: [
      "Inicio con por cobrar, vencido, vence hoy, próximos 7 días y cobrado del mes.",
      "Calendario de cobros por semana, con los vencidos marcados.",
      "Cuentas con enganche y plan semanal, catorcenal o mensual; pagos a las cuotas más antiguas.",
      "Recordatorios automáticos por correo, SMS y WhatsApp, con textos editables.",
      "Roles de administrador y oficina, y portal del cliente para ver su saldo.",
    ],
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "React", "AXZY UI System"],
    ficha: [
      { etiqueta: "API", valor: "Node + Express + Prisma sobre PostgreSQL" },
      { etiqueta: "Web", valor: "React 19 + Vite + Tailwind CSS v4 con AXZY UI System" },
      { etiqueta: "Planes", valor: "Semanal, catorcenal o mensual, N pagos, con enganche opcional" },
      { etiqueta: "Avisos", valor: "Correo (Resend), SMS y WhatsApp, con llave única por aviso" },
      { etiqueta: "Roles", valor: "Administrador, oficina y cliente (portal /mi-cuenta)" },
    ],
    nota: "Capturas de la app en local con datos de demostración: inicio, calendario de cobros y cuentas.",
    gradiente: "from-green-500 to-emerald-600",
    icono: "money",
    capturas: [
      { src: "/productos/cuotas-inicio.webp", titulo: "Inicio: por cobrar, vencidos y cobros de hoy" },
      { src: "/productos/cuotas-cobros.webp", titulo: "Calendario de cobros de la semana" },
      { src: "/productos/cuotas-cuentas.webp", titulo: "Cuentas con productos, saldo, próximo pago y plan" },
    ],
  },
];
