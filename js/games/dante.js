
// ==========================================
// GRAND THEFT DATA VI
// JUEGO 2 - DANTE MOTORS
// ==========================================

const DanteGame = {

    avatar: "assets/avatares/FOTO_PERFIL_DANTE.webp",

    resultados: {},
    imagenesVehiculos: {

    "911 GT3": "assets/vehiculos/porsche.png",

    "Golf GTI": "assets/vehiculos/golf.png",

    "Aventador": "assets/vehiculos/lamborghini.png",

    "Mustang GT": "assets/vehiculos/mustang.png",

    "488 GTB": "assets/vehiculos/ferrari.png",

    "M3": "assets/vehiculos/bmw.png"
},

    // ======================================
    // CONFIGURACION DE RETOS
    // ======================================

    retos: {

        1: {

            titulo: "A toda velocidad",

            xp: 50,

            solucion: `

                SELECT modelo, marca, precio,
                       velocidad, color

                FROM vehiculos

                WHERE velocidad > 280

                AND precio <= 200000;

            `,

            ordenImportante: false,

            requisitos: [

                {
                    titulo: "Consulta SELECT",

                    patron: /\bSELECT\b/i,

                    mensaje:
                        "Utiliza SELECT para consultar datos."
                },

                {
                    titulo: "Filtrado WHERE",

                    patron: /\bWHERE\b/i,

                    mensaje:
                        "Utiliza WHERE para filtrar vehículos."
                },

                {
                    titulo: "Operador lógico AND",

                    patron: /\bAND\b/i,

                    mensaje:
                        "Combina las dos condiciones con AND."
                }
            ]
        }
    },


    // ======================================
    // ESCAPAR TEXTO HTML
    // ======================================

    escapar(valor) {

        return String(valor ?? "")

            .replaceAll("&", "&amp;")

            .replaceAll("<", "&lt;")

            .replaceAll(">", "&gt;")

            .replaceAll('"', "&quot;")

            .replaceAll("'", "&#39;");
    },


    // ======================================
    // FORMATO MONETARIO
    // ======================================

    dinero(valor) {

        return "$" + Number(valor).toLocaleString(

            "es-ES",

            {
                maximumFractionDigits: 2
            }
        );
    },


    // ======================================
    // ABRIR TERMINAL DE CONSULTAS
    // ======================================

    async abrirConsulta(id) {

        const reto = this.retos[id];

        await Terminal.abrirReto(

            "dante",

            {

                titulo: `DANTE · RETO 0${id}`,

                validar: () =>

                    Validators.validarConsulta(

                        "dante",

                        Terminal.editor.value,

                        reto
                    ),

                alCompletar: resultado => {

                    if (

                        Missions.misionActual?.id
                            !== "dante" ||

                        Missions.retoActual?.id
                            !== id

                    ) return;

                    this.resultados[id] =

                        resultado.resultados[0];

                    if (id === 1) {

                        this.mostrarEscaparate(
                            this.resultados[id]
                        );

                    } else if (id === 2) {

                        this.mostrarCatalogo(
                            this.resultados[id]
                        );

                    } else if (id === 3) {

                        this.mostrarLocalizaciones(
                            this.resultados[id]
                        );

                    } else if (id === 4) {

                        this.mostrarInformeFinanciero(
                            this.resultados[id]
                        );
                    } else if (id === 5) {

                        this.mostrarRanking(
                            this.resultados[id]
                        );
                    }

                    Missions.completarReto();
                }
            }
        );
    },


    // ======================================
    // RETO 1
    // ======================================

    mostrarReto1() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 01 · 50 XP

            </span>

            <h3>A toda velocidad</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Lucía me ha hablado muy bien de ti.

                        Tengo un cliente importante que

                        quiere un deportivo rápido, pero

                        no piensa gastarse más de

                        doscientos mil dólares.

                        Encuentra los coches que encajan

                        con sus exigencias.

                    </p>

                </div>

            </div>

            <div class="dante-cliente-vip">

                <span class="dante-etiqueta">

                    SOLICITUD CONFIDENCIAL

                </span>

                <h3>CLIENTE VIP · #001</h3>

                <p>

                    Búsqueda de vehículos deportivos

                </p>

                <div class="dante-criterios">

                    <div class="dante-criterio">

                        <span><img class="gtd-car-icon" src="assets/vehiculos/lamborghini.png" alt="Deportivo"></span>

                        <small>VELOCIDAD MÁXIMA</small>

                        <strong>&gt; 280</strong>

                        <small>km/h</small>

                    </div>

                    <div class="dante-criterio">

                        <span>💵</span>

                        <small>PRESUPUESTO</small>

                        <strong>≤ $200.000</strong>

                        <small>USD</small>

                    </div>

                </div>

            </div>

            <section class="dante-panel">

                <h4>INFORMACIÓN SOLICITADA</h4>

                <p>

                    Consulta la tabla

                    <code>vehiculos</code>.

                    Devuelve las siguientes columnas

                    en este orden:

                </p>

                <div class="dante-columnas">

                    <code>modelo</code>

                    <code>marca</code>

                    <code>precio</code>

                    <code>velocidad</code>

                    <code>color</code>

                </div>

                <p>

                    Combina ambas condiciones mediante

                    el operador lógico AND.

                    El orden de los vehículos no importa.

                </p>

            </section>

            <div class="dante-terminal-acceso">

                <span>💻</span>

                <div>

                    <h3>CONSULTA DE INTELIGENCIA</h3>

                    <p>

                        Acceso de lectura a la base

                        de datos de Dante Motors.

                    </p>

                    <button id="dante-terminal-1"
                            class="mision-boton principal-mision">

                        ABRIR TERMINAL SQL →

                    </button>

                </div>

            </div>

            <div class="mision-controles">

                <button id="dante-pista-1"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

            <section id="dante-resultado-1"
                     class="dante-panel"
                     hidden>

            </section>

        `;

        document.getElementById("dante-terminal-1")

            .addEventListener("click", () => {

                this.abrirConsulta(1);
            });

        document.getElementById("dante-pista-1")

            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Utiliza SELECT para elegir las columnas, " +

                    "FROM para indicar la tabla y WHERE " +

                    "para establecer las condiciones. " +

                    "Recuerda que AND exige que ambas " +

                    "condiciones se cumplan simultáneamente.",

                    "pista"
                );
            });

        if (this.resultados[1]) {

            this.mostrarEscaparate(
                this.resultados[1]
            );
        }

        if (Missions.estaCompletado("dante", 1)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // ESCAPARATE DE VEHICULOS
    // ======================================

    mostrarEscaparate(resultado) {

        const contenedor = document.getElementById(

            "dante-resultado-1"
        );

        if (!contenedor) return;

        contenedor.hidden = false;

        const colores = {

            Rosa: "#ff329d",

            Rojo: "#ef4444",

            Negro: "#18181b",

            Azul: "#38bdf8",

            Amarillo: "#facc15",

            Gris: "#94a3b8",

            Verde: "#22c55e",

            Blanco: "#f8fafc",

            Morado: "#a855f7",

            Naranja: "#fb923c"
        };

        contenedor.innerHTML = `

            <span class="dante-etiqueta">

                INFORME DE BÚSQUEDA

            </span>

            <h3>

                ${resultado.values.length}

                vehículos encontrados

            </h3>

            <p>

                Estos son los vehículos que cumplen

                las condiciones del cliente VIP.

            </p>

            <div class="dante-escaparate">

                ${resultado.values.map(fila => {

                    const [

                        modelo,

                        marca,

                        precio,

                        velocidad,

                        color

                    ] = fila;

                    const colorVisual =

                        colores[color] || "#94a3b8";

                    return `

                        <article class="dante-coche"
                                 style="--coche-color:${colorVisual}">

                            <div class="dante-coche-imagen">
                                <img
                                    src="${this.escapar(this.imagenesVehiculos[modelo] || '')}"
                                    alt="${this.escapar(marca + ' ' + modelo)}"
                                    loading="lazy"
                                >
                            </div>

                            <div class="dante-coche-info">

                                <small>

                                    ${this.escapar(marca)}

                                </small>

                                <h3>

                                    ${this.escapar(modelo)}

                                </h3>

                                <strong>

                                    ${this.dinero(precio)}

                                </strong>

                                <div class="dante-coche-datos">

                                    <span>

                                        ⚡ ${this.escapar(velocidad)}

                                        km/h

                                    </span>

                                    <span>

                                        🎨 ${this.escapar(color)}

                                    </span>

                                </div>

                            </div>

                        </article>

                    `;

                }).join("")}

            </div>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Excelente trabajo. Has encontrado

                        justo lo que buscaba nuestro cliente.

                        Así se hacen los negocios.

                    </p>

                </div>

            </div>

        `;
    }
};


// ==========================================
// REGISTRAR MISION DE DANTE
// ==========================================

Missions.registrar({

    id: "dante",

    personaje: "Dante",

    empresa: "DANTE MOTORS",

    titulo: "Vice City Intelligence",

    subtitulo: "Misión 02 · Consultas y análisis SQL",

    avatar: DanteGame.avatar,

    color: "#00e5ff",

    dinero: 2500,

    xp: 400,

    siguiente: "victoria",

    descripcion:

        "Dante dirige una red de concesionarios " +

        "de vehículos de lujo. Necesita analizar " +

        "su información para encontrar oportunidades " +

        "de negocio y mejorar sus decisiones.",

    mensaje:

        "Lucía dice que eres bueno con los datos. " +

        "Aquí jugamos en otra liga. Si consigues " +

        "convertir mis datos en dinero, tendremos " +

        "muchos negocios juntos.",

    mensajeFinal:

        "Has demostrado que sabes convertir información " +

        "en oportunidades. Victoria Enterprises necesita " +

        "a alguien como tú. Te conseguiré una reunión.",

    objetivos: [

        "01. Consultar y filtrar información.",

        "02. Ordenar resultados de una consulta.",

        "03. Relacionar datos de varias tablas.",

        "04. Calcular indicadores empresariales.",

        "05. Agrupar y comparar resultados."
    ],

    retos: [

        {
            id: 1,

            nombreCorto: "Buscar",

            titulo: "A toda velocidad",

            xp: 50,

            render: () => DanteGame.mostrarReto1()
        },

        {
            id: 2,

            nombreCorto: "Ordenar",

            titulo: "Catálogo VIP",

            xp: 50,

            render: null
        },

        {
            id: 3,

            nombreCorto: "Localizar",

            titulo: "Localiza los deportivos",

            xp: 100,

            render: null
        },

        {
            id: 4,

            nombreCorto: "Analizar",

            titulo: "El dinero habla",

            xp: 100,

            render: null
        },

        {
            id: 5,

            nombreCorto: "Comparar",

            titulo: "El rey de los concesionarios",

            xp: 100,

            render: null
        }
    ]
});


// ==========================================
// DANTE - RETO 2
// CATALOGO VIP
// ==========================================

DanteGame.retos[2] = {

    titulo: "Catálogo VIP",

    xp: 50,

    solucion: `

        SELECT modelo, precio
        FROM vehiculos
        ORDER BY precio DESC;

    `,

    ordenImportante: true,

    requisitos: [

        {
            titulo: "Consulta SELECT",

            patron: /\bSELECT\b/i,

            mensaje:
                "Utiliza SELECT para consultar los vehículos."
        },

        {
            titulo: "Ordenación ORDER BY",

            patron: /\bORDER\s+BY\b/i,

            mensaje:
                "Utiliza ORDER BY para ordenar el catálogo."
        },

        {
            titulo: "Orden descendente",

            patron: /\bDESC\b/i,

            mensaje:
                "Utiliza DESC para ordenar de mayor a menor precio."
        }
    ]
};

// ==========================================
// INTERFAZ DEL CATALOGO VIP
// ==========================================

Object.assign(DanteGame, {

    mostrarReto2() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 02 · 50 XP

            </span>

            <h3>Catálogo VIP</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Buen trabajo con nuestro cliente.

                        Esta noche tenemos un evento privado

                        en Vice Beach y necesito presentar

                        nuestra colección de vehículos.

                        Quiero que los más exclusivos

                        aparezcan primero.

                        Aquí el orden importa.

                    </p>

                </div>

            </div>

            <section class="dante-vip-portada">

                <span class="dante-vip-corona">♛</span>

                <span class="dante-vip-exclusivo">

                    PRIVATE COLLECTION

                </span>

                <h2>DANTE MOTORS</h2>

                <p>VICE CITY · EXCLUSIVE AUTOMOBILES</p>

                <div class="dante-vip-separador"></div>

                <span>

                    ACCESO RESERVADO A CLIENTES VIP

                </span>

            </section>

            <section class="dante-panel">

                <h4>ENCARGO DEL CONCESIONARIO</h4>

                <p>

                    Genera un catálogo con todos los

                    vehículos registrados en la tabla

                    <code>vehiculos</code>.

                </p>

                <p>

                    Devuelve únicamente estas columnas,

                    en el orden indicado:

                </p>

                <div class="dante-columnas">

                    <code>modelo</code>

                    <code>precio</code>

                </div>

                <div class="dante-orden-info">

                    <span>💎</span>

                    <div>

                        <strong>

                            Mayor precio → Menor precio

                        </strong>

                        <p>

                            Utiliza una ordenación descendente.

                            No excluyas ningún vehículo.

                        </p>

                    </div>

                </div>

            </section>

            <div class="dante-terminal-acceso">

                <span>💻</span>

                <div>

                    <h3>GENERADOR DE CATÁLOGOS</h3>

                    <p>

                        Ejecuta una consulta SQL para

                        generar la colección VIP.

                    </p>

                    <button id="dante-terminal-2"
                            class="mision-boton principal-mision">

                        ABRIR TERMINAL SQL →

                    </button>

                </div>

            </div>

            <div class="mision-controles">

                <button id="dante-pista-2"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

            <section id="dante-resultado-2"
                     class="dante-panel dante-catalogo-panel"
                     hidden>

            </section>

        `;

        document.getElementById("dante-terminal-2")
            .addEventListener("click", () => {

                this.abrirConsulta(2);
            });

        document.getElementById("dante-pista-2")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "ORDER BY permite ordenar los resultados " +

                    "según una columna. ASC significa ascendente " +

                    "y DESC significa descendente. " +

                    "Consulta la lección 8 de SQLpedia.",

                    "pista"
                );
            });

        if (this.resultados[2]) {

            this.mostrarCatalogo(
                this.resultados[2]
            );
        }

        if (Missions.estaCompletado("dante", 2)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // GENERAR CATALOGO DESDE RESULTADOS SQL
    // ======================================

    mostrarCatalogo(resultado) {

        const contenedor = document.getElementById(
            "dante-resultado-2"
        );

        if (!contenedor) return;

        contenedor.hidden = false;

        const filas = resultado.values;

        const precioTotal = filas.reduce(

            (total, fila) =>
                total + Number(fila[1]),

            0
        );

        contenedor.innerHTML = `

            <div class="dante-catalogo-cabecera">

                <span class="dante-vip-exclusivo">

                    THE VIP COLLECTION

                </span>

                <h2>EXCLUSIVE AUTOMOBILES</h2>

                <p>

                    Catálogo generado mediante SQL

                </p>

            </div>

            <div class="dante-catalogo-resumen">

                <div>

                    <small>VEHÍCULOS</small>

                    <strong>${filas.length}</strong>

                </div>

                <div>

                    <small>VALOR DEL CATÁLOGO</small>

                    <strong>

                        ${this.dinero(precioTotal)}

                    </strong>

                </div>

            </div>

            <div class="dante-catalogo-grid">

                ${filas.map((fila, indice) => {

                    const [modelo, precio] = fila;

                    const imagen =
                        this.imagenesVehiculos[modelo];

                    return `

                        <article class="dante-vip-coche
                            ${indice === 0 ? "destacado" : ""}">

                            <div class="dante-vip-imagen">

                                <img
                                    src="${this.escapar(imagen || "")}"
                                    alt="${this.escapar(modelo)}"
                                    loading="lazy"
                                >

                                <span class="dante-vip-posicion">

                                    #${String(indice + 1)
                                        .padStart(2, "0")}

                                </span>

                                ${indice === 0 ? `

                                    <span class="dante-vip-premium">

                                        ♛ MOST EXCLUSIVE

                                    </span>

                                ` : ""}

                            </div>

                            <div class="dante-vip-info">

                                <small>

                                    DANTE MOTORS COLLECTION

                                </small>

                                <h3>

                                    ${this.escapar(modelo)}

                                </h3>

                                <strong>

                                    ${this.dinero(precio)}

                                </strong>

                            </div>

                        </article>

                    `;

                }).join("")}

            </div>

            <div class="dante-catalogo-pie">

                <span>♛</span>

                <p>

                    LUXURY IS NOT A CHOICE.

                    IT'S A LIFESTYLE.

                </p>

                <small>DANTE MOTORS · VICE CITY</small>

            </div>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Impresionante. Ahora nuestros clientes

                        podrán ver primero las piezas más

                        exclusivas de la colección.

                        Una buena presentación también

                        empieza con una buena consulta.

                    </p>

                </div>

            </div>

        `;
    }
});


// ==========================================
// ACTIVAR EL SEGUNDO RETO
// ==========================================

Missions.registro.dante.retos.find(

    reto => reto.id === 2

).render = () => DanteGame.mostrarReto2();


// ==========================================
// DANTE - RETO 3
// LOCALIZA LOS DEPORTIVOS
// ==========================================

DanteGame.retos[3] = {

    titulo: "Localiza los deportivos",

    xp: 100,

    solucion: `

        SELECT v.modelo, c.nombre, c.distrito
        FROM vehiculos AS v
        INNER JOIN concesionarios AS c
            ON v.id_concesionario = c.id_concesionario;

    `,

    ordenImportante: false,

    requisitos: [

        {
            titulo: "Consulta SELECT",

            patron: /\bSELECT\b/i,

            mensaje:
                "Utiliza SELECT para recuperar la información."
        },

        {
            titulo: "Relación entre tablas",

            patron: /\b(?:INNER\s+)?JOIN\b/i,

            mensaje:
                "Utiliza INNER JOIN para relacionar las tablas."
        },

        {
            titulo: "Condición de unión",

            patron: /\bON\b/i,

            mensaje:
                "Utiliza ON para indicar cómo se relacionan las tablas."
        }
    ]
};

// ==========================================
// DANTE - INTERFAZ DEL RETO 3
// ==========================================

Object.assign(DanteGame, {

    mostrarReto3() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 03 · 100 XP

            </span>

            <h3>Localiza los deportivos</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Tenemos vehículos repartidos por

                        toda Vice City. El problema es que

                        la información de los coches y la

                        de los concesionarios se almacena

                        en tablas diferentes.

                        Necesito que conectes esos datos

                        y localices cada vehículo.

                    </p>

                </div>

            </div>

            <section class="dante-operaciones">

                <div class="dante-operaciones-cabecera">

                    <div>

                        <span class="dante-etiqueta">

                            DANTE INTELLIGENCE SYSTEM

                        </span>

                        <h3>VICE CITY TRACKING</h3>

                    </div>

                    <span class="dante-sistema-activo">

                        ● ONLINE

                    </span>

                </div>

                <div class="dante-mapa-tracking">

                    <img
                        src="assets/mapa/01_mapa_vice_city.png"
                        alt="Mapa de Vice City"
                    >

                    <div class="dante-mapa-overlay">

                        <span>GPS SYSTEM</span>

                        <strong>

                            BUSCANDO VEHÍCULOS...

                        </strong>

                        <small>

                            PENDIENTE DE CONSULTA SQL

                        </small>

                    </div>

                </div>

                <div class="dante-distritos">

                    <div>

                        <span>🏙️</span>

                        <strong>Downtown</strong>

                    </div>

                    <div>

                        <span>🌴</span>

                        <strong>Vice Beach</strong>

                    </div>

                    <div>

                        <span>🏘️</span>

                        <strong>Little Havana</strong>

                    </div>

                </div>

            </section>

            <section class="dante-panel">

                <h4>FUENTES DE INFORMACIÓN</h4>

                <p>

                    Los datos que necesitas están

                    distribuidos entre estas dos tablas.

                </p>

                <div class="dante-join-esquema">

                    <div class="dante-join-tabla">

                        <header>🚘 vehiculos</header>

                        <div>id_vehiculo <b>PK</b></div>

                        <div class="campo-relacion">

                            id_concesionario <b>FK</b>

                        </div>

                        <div>modelo</div>

                        <div>marca</div>

                        <div>precio</div>

                        <div>velocidad</div>

                        <div>estado</div>

                        <div>color</div>

                    </div>

                    <div class="dante-join-conexion">

                        <span>N : 1</span>

                        <strong>⟷</strong>

                        <small>RELACIÓN</small>

                    </div>

                    <div class="dante-join-tabla">

                        <header>🏢 concesionarios</header>

                        <div class="campo-relacion">

                            id_concesionario <b>PK</b>

                        </div>

                        <div>nombre</div>

                        <div>distrito</div>

                    </div>

                </div>

            </section>

            <section class="dante-panel">

                <h4>INFORMACIÓN SOLICITADA</h4>

                <p>

                    Recupera todos los vehículos junto

                    con el nombre y el distrito del

                    concesionario al que pertenecen.

                </p>

                <p>

                    Devuelve las siguientes columnas

                    en este orden:

                </p>

                <div class="dante-columnas">

                    <code>modelo</code>

                    <code>nombre</code>

                    <code>distrito</code>

                </div>

                <p>

                    Relaciona ambas tablas mediante

                    INNER JOIN. El orden de los

                    resultados no importa.

                </p>

            </section>

            <div class="dante-terminal-acceso">

                <span>📡</span>

                <div>

                    <h3>LOCALIZADOR DE VEHÍCULOS</h3>

                    <p>

                        Conecta las bases de información

                        mediante una consulta SQL.

                    </p>

                    <button id="dante-terminal-3"
                            class="mision-boton principal-mision">

                        ABRIR TERMINAL SQL →

                    </button>

                </div>

            </div>

            <div class="mision-controles">

                <button id="dante-pista-3"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

            <section id="dante-resultado-3"
                     class="dante-panel"
                     hidden>

            </section>

        `;

        document.getElementById("dante-terminal-3")
            .addEventListener("click", () => {

                this.abrirConsulta(3);
            });

        document.getElementById("dante-pista-3")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "INNER JOIN permite combinar registros " +

                    "de dos tablas. Busca el campo que " +

                    "comparten vehiculos y concesionarios " +

                    "y utiliza ON para establecer la unión. " +

                    "Puedes utilizar alias para simplificar " +

                    "los nombres. Consulta la lección 9 " +

                    "de SQLpedia.",

                    "pista"
                );
            });

        if (this.resultados[3]) {

            this.mostrarLocalizaciones(
                this.resultados[3]
            );
        }

        if (Missions.estaCompletado("dante", 3)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // GENERAR LOCALIZACIONES DESDE SQL
    // ======================================

    mostrarLocalizaciones(resultado) {

        const contenedor = document.getElementById(
            "dante-resultado-3"
        );

        if (!contenedor) return;

        contenedor.hidden = false;

        const concesionarios = new Map();

        resultado.values.forEach(fila => {

            const [modelo, nombre, distrito] = fila;

            const clave = JSON.stringify([
                nombre,
                distrito
            ]);

            if (!concesionarios.has(clave)) {

                concesionarios.set(clave, {

                    nombre,

                    distrito,

                    vehiculos: []
                });
            }

            concesionarios.get(clave)
                .vehiculos.push(modelo);
        });

        const estilosDistritos = {

            "Downtown": {
                icono: "🏙️",
                color: "#38bdf8"
            },

            "Vice Beach": {
                icono: "🌴",
                color: "#facc15"
            },

            "Little Havana": {
                icono: "🏘️",
                color: "#fb923c"
            }
        };

        const grupos = [...concesionarios.values()]
            .sort((a, b) =>
                a.distrito.localeCompare(b.distrito)
            );

        const overlay = document.querySelector(
            ".dante-mapa-overlay"
        );

        if (overlay) {

            overlay.classList.add("localizado");

            overlay.querySelector("strong")
                .textContent = "VEHÍCULOS LOCALIZADOS";

            overlay.querySelector("small")
                .textContent = "CONSULTA SQL VERIFICADA";
        }

        contenedor.innerHTML = `

            <span class="dante-etiqueta">

                INFORME DE LOCALIZACIÓN

            </span>

            <h3>RED DE CONCESIONARIOS</h3>

            <div class="dante-tracking-resumen">

                <div>

                    <small>VEHÍCULOS LOCALIZADOS</small>

                    <strong>

                        ${resultado.values.length}

                    </strong>

                </div>

                <div>

                    <small>CONCESIONARIOS</small>

                    <strong>

                        ${concesionarios.size}

                    </strong>

                </div>

                <div>

                    <small>ESTADO DEL SISTEMA</small>

                    <strong class="tracking-exito">

                        ✓ COMPLETO

                    </strong>

                </div>

            </div>

            <div class="dante-sucursales">

                ${grupos.map(grupo => {

                    const estilo =
                        estilosDistritos[grupo.distrito] ||
                        {
                            icono: "📍",
                            color: "#94a3b8"
                        };

                    return `

                        <article class="dante-sucursal"
                                 style="--distrito-color:${estilo.color}">

                            <header>

                                <span class="dante-sucursal-icono">

                                    ${estilo.icono}

                                </span>

                                <div>

                                    <small>

                                        ${this.escapar(grupo.distrito)}

                                    </small>

                                    <h3>

                                        ${this.escapar(grupo.nombre)}

                                    </h3>

                                </div>

                                <span class="dante-sucursal-total">

                                    ${grupo.vehiculos.length}

                                    VEHÍCULOS

                                </span>

                            </header>

                            <div class="dante-sucursal-coches">

                                ${grupo.vehiculos.map(modelo => `

                                    <div class="dante-tracking-coche">

                                        <div class="dante-tracking-imagen">

                                            <img
                                                src="${this.escapar(
                                                    this.imagenesVehiculos[modelo] || ""
                                                )}"
                                                alt="${this.escapar(modelo)}"
                                                loading="lazy"
                                            >

                                            <span>

                                                ● LOCALIZADO

                                            </span>

                                        </div>

                                        <strong>

                                            ${this.escapar(modelo)}

                                        </strong>

                                    </div>

                                `).join("")}

                            </div>

                        </article>

                    `;

                }).join("")}

            </div>

            <div class="dante-tracking-conclusion">

                <span>✓</span>

                <div>

                    <strong>

                        INFORMACIÓN VINCULADA CORRECTAMENTE

                    </strong>

                    <p>

                        Has relacionado los datos de dos

                        tablas mediante una consulta SQL.

                        Ahora podemos conocer el concesionario

                        de cada vehículo sin duplicar esa

                        información en la base de datos.

                    </p>

                </div>

            </div>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Excelente. Ahora sabemos dónde

                        está cada vehículo de nuestra red.

                        Es increíble lo que puedes hacer

                        conectando la información adecuada.

                        Vamos a hablar de dinero.

                    </p>

                </div>

            </div>

        `;
    }
});


// ==========================================
// ACTIVAR EL TERCER RETO
// ==========================================

Missions.registro.dante.retos.find(

    reto => reto.id === 3

).render = () => DanteGame.mostrarReto3();


// ==========================================
// DANTE - RETO 4
// EL DINERO HABLA
// ==========================================

DanteGame.retos[4] = {

    titulo: "El dinero habla",

    xp: 100,

    solucion: `

        SELECT
            COUNT(*) AS numero_ventas,
            SUM(importe) AS ingresos,
            AVG(importe) AS importe_medio
        FROM ventas;

    `,

    ordenImportante: false,

    requisitos: [

        {
            titulo: "Número de ventas",

            patron: /\bCOUNT\s*\(/i,

            mensaje:
                "Utiliza COUNT() para contar las ventas."
        },

        {
            titulo: "Ingresos totales",

            patron: /\bSUM\s*\(/i,

            mensaje:
                "Utiliza SUM() para calcular los ingresos."
        },

        {
            titulo: "Importe medio",

            patron: /\bAVG\s*\(/i,

            mensaje:
                "Utiliza AVG() para calcular el importe medio."
        }
    ]
};

// ==========================================
// DANTE CAPITAL
// FINANCIAL INTELLIGENCE
// ==========================================

Object.assign(DanteGame, {

    mostrarReto4() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 04 · 100 XP

            </span>

            <h3>El dinero habla</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Los coches están bien, pero lo que

                        realmente mueve esta ciudad es el dinero.

                        Mañana tengo una reunión con inversores

                        y necesito conocer el rendimiento

                        de nuestros concesionarios.

                        Quiero cifras, no suposiciones.

                    </p>

                </div>

            </div>

            <section class="capital-dashboard">

                <header class="capital-header">

                    <div class="capital-identidad">

                        <div class="capital-logo">

                            D<span>C</span>

                        </div>

                        <div>

                            <strong>DANTE CAPITAL</strong>

                            <small>

                                FINANCIAL INTELLIGENCE

                            </small>

                        </div>

                    </div>

                    <span class="capital-privado">

                        🔒 ACCESO PRIVADO

                    </span>

                </header>

                <div class="capital-contenido">

                    <div class="capital-bienvenida">

                        <span class="capital-etiqueta">

                            EXECUTIVE DASHBOARD

                        </span>

                        <h2>Resumen financiero</h2>

                        <p>

                            Rendimiento comercial consolidado

                            de Dante Motors.

                        </p>

                        <span class="capital-periodo">

                            Periodo: todas las ventas registradas

                        </span>

                    </div>

                    <div class="capital-kpis">

                        <article class="capital-kpi">

                            <span class="capital-kpi-icono">

                                ▤

                            </span>

                            <small>VENTAS REALIZADAS</small>

                            <strong id="capital-ventas">

                                —

                            </strong>

                            <span class="capital-kpi-fuente">

                                COUNT · Total de operaciones

                            </span>

                        </article>

                        <article class="capital-kpi principal">

                            <span class="capital-kpi-icono">

                                $

                            </span>

                            <small>INGRESOS TOTALES</small>

                            <strong id="capital-ingresos">

                                —

                            </strong>

                            <span class="capital-kpi-fuente">

                                SUM · Facturación acumulada

                            </span>

                        </article>

                        <article class="capital-kpi">

                            <span class="capital-kpi-icono">

                                ≈

                            </span>

                            <small>IMPORTE MEDIO</small>

                            <strong id="capital-media">

                                —

                            </strong>

                            <span class="capital-kpi-fuente">

                                AVG · Importe por operación

                            </span>

                        </article>

                    </div>

                    <div id="capital-estado"
                         class="capital-estado"
                         role="status">

                        <span class="capital-indicador"></span>

                        Esperando datos de la consulta SQL.

                    </div>

                    <div class="capital-informe-bloqueado"
                         id="capital-informe-bloqueado">

                        <span>🔐</span>

                        <h3>Informe pendiente de generación</h3>

                        <p>

                            Completa la consulta financiera

                            para desbloquear los indicadores.

                        </p>

                    </div>

                </div>

                <footer class="capital-footer">

                    <span>DANTE MOTORS GROUP</span>

                    <span>CONFIDENTIAL · INTERNAL USE</span>

                </footer>

            </section>

            <section class="dante-panel">

                <h4>ENCARGO FINANCIERO</h4>

                <p>

                    Utiliza la tabla <code>ventas</code>

                    para calcular los siguientes indicadores:

                </p>

                <div class="capital-objetivos">

                    <div>

                        <span>01</span>

                        <div>

                            <strong>Número total de ventas</strong>

                            <p>

                                Cuenta todas las operaciones

                                registradas.

                            </p>

                        </div>

                    </div>

                    <div>

                        <span>02</span>

                        <div>

                            <strong>Ingresos totales</strong>

                            <p>

                                Suma los importes de todas

                                las ventas.

                            </p>

                        </div>

                    </div>

                    <div>

                        <span>03</span>

                        <div>

                            <strong>Importe medio de venta</strong>

                            <p>

                                Calcula la media de los

                                importes registrados.

                            </p>

                        </div>

                    </div>

                </div>

                <p>

                    Devuelve los tres indicadores en una

                    única fila y en este orden:

                </p>

                <div class="dante-columnas">

                    <code>numero_ventas</code>

                    <code>ingresos</code>

                    <code>importe_medio</code>

                </div>

                <p>

                    No filtres ninguna venta ni agrupes

                    los resultados por concesionario.

                </p>

            </section>

            <div class="capital-terminal">

                <div>

                    <small>DATABASE CONNECTION</small>

                    <h3>Motor de análisis financiero</h3>

                    <p>

                        Consulta la información comercial

                        directamente desde SQLite.

                    </p>

                </div>

                <button id="dante-terminal-4"
                        class="capital-boton">

                    GENERAR INFORME →

                </button>

            </div>

            <div class="mision-controles">

                <button id="dante-pista-4"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

            <section id="dante-resultado-4"
                     class="capital-resultado"
                     hidden>

            </section>

        `;

        document.getElementById("dante-terminal-4")
            .addEventListener("click", () => {

                this.abrirConsulta(4);
            });

        document.getElementById("dante-pista-4")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Las funciones de agregación permiten " +

                    "resumir muchos registros en un único " +

                    "resultado. COUNT(*) cuenta filas, " +

                    "SUM() suma valores y AVG() calcula " +

                    "su media. Puedes utilizar las tres " +

                    "funciones en una misma consulta. " +

                    "Consulta la lección 10 de SQLpedia.",

                    "pista"
                );
            });

        if (this.resultados[4]) {

            this.mostrarInformeFinanciero(
                this.resultados[4]
            );
        }

        if (Missions.estaCompletado("dante", 4)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // GENERAR INFORME FINANCIERO DESDE SQL
    // ======================================

    mostrarInformeFinanciero(resultado) {

        if (!resultado?.values?.length) return;

        const [ventas, ingresos, media] =
            resultado.values[0];

        const contenedor = document.getElementById(
            "dante-resultado-4"
        );

        if (!contenedor) return;

        // Actualizar los indicadores del dashboard

        document.getElementById(
            "capital-ventas"
        ).textContent = Number(ventas)
            .toLocaleString("es-ES");

        document.getElementById(
            "capital-ingresos"
        ).textContent = this.dinero(ingresos);

        document.getElementById(
            "capital-media"
        ).textContent = this.dinero(media);

        // Actualizar estado del sistema

        const estado = document.getElementById(
            "capital-estado"
        );

        estado.classList.add("verificado");

        estado.innerHTML = `

            <span class="capital-indicador"></span>

            Consulta verificada. Indicadores actualizados.

        `;

        document.getElementById(
            "capital-informe-bloqueado"
        ).hidden = true;

        contenedor.hidden = false;

        const fecha = new Date()
            .toLocaleDateString("es-ES");

        // Generar el informe ejecutivo

        contenedor.innerHTML = `

            <article class="capital-documento">

                <header class="capital-documento-header">

                    <div>

                        <small>DANTE CAPITAL</small>

                        <h2>Informe ejecutivo</h2>

                        <p>Resultados comerciales consolidados</p>

                    </div>

                    <span class="capital-sello">

                        ✓ VERIFICADO

                    </span>

                </header>

                <div class="capital-documento-meta">

                    <div>

                        <small>DEPARTAMENTO</small>

                        <strong>Financial Intelligence</strong>

                    </div>

                    <div>

                        <small>FECHA DE GENERACIÓN</small>

                        <strong>${fecha}</strong>

                    </div>

                    <div>

                        <small>FUENTE DE DATOS</small>

                        <strong>SQLite · ventas</strong>

                    </div>

                </div>

                <section class="capital-facturacion">

                    <small>FACTURACIÓN TOTAL</small>

                    <strong>

                        ${this.dinero(ingresos)}

                    </strong>

                    <p>

                        Importe acumulado de todas

                        las operaciones registradas.

                    </p>

                </section>

                <div class="capital-documento-tabla">

                    <table>

                        <thead>

                            <tr>

                                <th>Indicador</th>

                                <th>Función SQL</th>

                                <th>Resultado</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr>

                                <td>Ventas realizadas</td>

                                <td><code>COUNT()</code></td>

                                <td>${Number(ventas)}</td>

                            </tr>

                            <tr>

                                <td>Ingresos totales</td>

                                <td><code>SUM()</code></td>

                                <td>${this.dinero(ingresos)}</td>

                            </tr>

                            <tr>

                                <td>Importe medio</td>

                                <td><code>AVG()</code></td>

                                <td>${this.dinero(media)}</td>

                            </tr>

                        </tbody>

                    </table>

                </div>

                <section class="capital-interpretacion">

                    <h3>Resumen de resultados</h3>

                    <p>

                        Dante Motors ha registrado

                        <strong>${Number(ventas)} ventas</strong>,

                        generando una facturación acumulada de

                        <strong>${this.dinero(ingresos)}</strong>.

                        El importe medio de cada operación

                        asciende a

                        <strong>${this.dinero(media)}</strong>.

                    </p>

                </section>

                <div class="capital-nota">

                    <strong>INFORMACIÓN CONTABLE</strong>

                    <p>

                        Los ingresos no equivalen al beneficio.

                        Para calcular el beneficio sería

                        necesario conocer también los costes

                        y gastos de la empresa.

                    </p>

                </div>

                <footer class="capital-documento-footer">

                    <span>DC · DANTE CAPITAL</span>

                    <span>GENERADO MEDIANTE SQL</span>

                </footer>

            </article>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Ahora sí hablamos mi idioma.

                        Tenemos las cifras globales de

                        nuestra empresa en una sola consulta.

                        Pero todavía quiero saber cuál

                        de nuestros concesionarios está

                        generando más dinero.

                    </p>

                </div>

            </div>

        `;
    }
});


// ==========================================
// ACTIVAR EL CUARTO RETO
// ==========================================

Missions.registro.dante.retos.find(

    reto => reto.id === 4

).render = () => DanteGame.mostrarReto4();

// ==========================================
// DANTE - RETO 5
// EL REY DE LOS CONCESIONARIOS
// ==========================================

DanteGame.retos[5] = {

    titulo: "El rey de los concesionarios",

    xp: 100,

    solucion: `
        SELECT c.nombre,
               SUM(s.importe) AS ingresos
        FROM ventas AS s
        INNER JOIN vehiculos AS v
            ON s.id_vehiculo = v.id_vehiculo
        INNER JOIN concesionarios AS c
            ON v.id_concesionario = c.id_concesionario
        GROUP BY c.id_concesionario, c.nombre
        ORDER BY ingresos DESC;
    `,

    ordenImportante: true,

    requisitos: [

        {
            titulo: "Unión de tres tablas",

            patron: /\bJOIN\b[\s\S]*\bJOIN\b/i,

            mensaje:
                "Relaciona ventas, vehiculos y concesionarios."
        },

        {
            titulo: "Cálculo de ingresos",

            patron: /\bSUM\s*\(/i,

            mensaje:
                "Utiliza SUM() para calcular los ingresos."
        },

        {
            titulo: "Agrupación por concesionario",

            patron: /\bGROUP\s+BY\b/i,

            mensaje:
                "Utiliza GROUP BY para agrupar las ventas."
        },

        {
            titulo: "Clasificación empresarial",

            patron: /\bORDER\s+BY\b[\s\S]*\bDESC\b/i,

            mensaje:
                "Ordena los ingresos de mayor a menor."
        }
    ]
};


// ==========================================
// DANTE MOTORS - BUSINESS LEAGUE
// ==========================================

Object.assign(DanteGame, {

    mostrarReto5() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 05 · FINAL CHALLENGE · 100 XP

            </span>

            <h3>El rey de los concesionarios</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Ha llegado el momento de saber quién

                        domina realmente Vice City.

                        Tenemos tres concesionarios,

                        pero solo uno puede ocupar

                        el primer puesto.

                        Quiero que analices todas las ventas

                        y descubras cuál genera más ingresos.

                        Demuéstrame todo lo que has aprendido.

                    </p>

                </div>

            </div>

            <section class="league-portada">

                <div class="league-temporada">

                    VICE CITY · SEASON 01

                </div>

                <div class="league-trofeo">

                    🏆

                </div>

                <span class="league-subtitulo">

                    DANTE MOTORS PRESENTS

                </span>

                <h2>BUSINESS<br>LEAGUE</h2>

                <p>

                    THREE DEALERS. ONE CHAMPION.

                </p>

                <div class="league-estado">

                    CLASIFICACIÓN PENDIENTE

                </div>

            </section>

            <section class="dante-panel">

                <h4>LOS COMPETIDORES</h4>

                <div class="league-competidores">

                    <article style="--equipo:#38bdf8">

                        <span>🏙️</span>

                        <small>TEAM 01</small>

                        <h3>Downtown</h3>

                        <p>Dante Motors Downtown</p>

                    </article>

                    <article style="--equipo:#facc15">

                        <span>🌴</span>

                        <small>TEAM 02</small>

                        <h3>Luxury</h3>

                        <p>Dante Motors Luxury</p>

                    </article>

                    <article style="--equipo:#fb923c">

                        <span>🏘️</span>

                        <small>TEAM 03</small>

                        <h3>Customs</h3>

                        <p>Dante Motors Customs</p>

                    </article>

                </div>

            </section>

            <section class="dante-panel">

                <h4>CONEXIÓN DE DATOS</h4>

                <p>

                    Para resolver este reto necesitarás

                    información de tres tablas relacionadas.

                </p>

                <div class="league-relaciones">

                    <div class="league-tabla">

                        <header>ventas</header>

                        <span>id_venta · PK</span>

                        <span class="league-clave">

                            id_vehiculo · FK

                        </span>

                        <span>importe</span>

                    </div>

                    <div class="league-flecha">

                        →

                    </div>

                    <div class="league-tabla">

                        <header>vehiculos</header>

                        <span class="league-clave">

                            id_vehiculo · PK

                        </span>

                        <span>modelo</span>

                        <span class="league-clave">

                            id_concesionario · FK

                        </span>

                    </div>

                    <div class="league-flecha">

                        →

                    </div>

                    <div class="league-tabla">

                        <header>concesionarios</header>

                        <span class="league-clave">

                            id_concesionario · PK

                        </span>

                        <span>nombre</span>

                        <span>distrito</span>

                    </div>

                </div>

                <small>

                    Esquema simplificado de los campos

                    necesarios para resolver el reto.

                </small>

            </section>

            <section class="dante-panel">

                <h4>DESAFÍO FINAL</h4>

                <p>

                    Calcula los ingresos totales de cada

                    concesionario utilizando las ventas

                    registradas en la base de datos.

                </p>

                <div class="league-pasos">

                    <div>

                        <span>01</span>

                        Relaciona las tres tablas.

                    </div>

                    <div>

                        <span>02</span>

                        Agrupa las ventas por concesionario.

                    </div>

                    <div>

                        <span>03</span>

                        Calcula los ingresos de cada grupo.

                    </div>

                    <div>

                        <span>04</span>

                        Ordena de mayor a menor ingreso.

                    </div>

                </div>

                <p>

                    Devuelve únicamente estas dos columnas

                    en el orden indicado:

                </p>

                <div class="dante-columnas">

                    <code>nombre</code>

                    <code>ingresos</code>

                </div>

            </section>

            <div class="league-acceso">

                <div>

                    <small>FINAL CHALLENGE</small>

                    <h3>¿QUIÉN DOMINA VICE CITY?</h3>

                    <p>

                        Ejecuta la consulta y descubre

                        al campeón de la Business League.

                    </p>

                </div>

                <button id="dante-terminal-5"
                        class="league-boton">

                    INICIAR DESAFÍO →

                </button>

            </div>

            <div class="mision-controles">

                <button id="dante-pista-5"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

            <section id="dante-resultado-5"
                     class="league-resultados"
                     hidden>

            </section>

        `;

        document.getElementById("dante-terminal-5")
            .addEventListener("click", () => {

                this.abrirConsulta(5);
            });

        document.getElementById("dante-pista-5")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Empieza por la tabla ventas. " +

                    "Relaciona cada venta con su vehículo " +

                    "y después cada vehículo con su " +

                    "concesionario. Utiliza SUM(importe) " +

                    "junto con GROUP BY para obtener los " +

                    "ingresos de cada concesionario. " +

                    "Finalmente, ordena los resultados " +

                    "de forma descendente. Consulta las " +

                    "lecciones 8, 9 y 10 de SQLpedia.",

                    "pista"
                );
            });

        if (this.resultados[5]) {

            this.mostrarRanking(
                this.resultados[5]
            );
        }

        if (Missions.estaCompletado("dante", 5)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // GENERAR RANKING DESDE SQL
    // ======================================

    mostrarRanking(resultado) {

        if (!resultado?.values?.length) return;

        const contenedor = document.getElementById(
            "dante-resultado-5"
        );

        if (!contenedor) return;

        const filas = resultado.values;

        const total = filas.reduce(

            (suma, fila) =>
                suma + Number(fila[1]),

            0
        );

        const maximo = Math.max(

            ...filas.map(fila => Number(fila[1]))
        );

        const equipos = {

            "Dante Motors Downtown": {

                corto: "Downtown",

                icono: "🏙️",

                color: "#38bdf8"
            },

            "Dante Motors Luxury": {

                corto: "Luxury",

                icono: "🌴",

                color: "#facc15"
            },

            "Dante Motors Customs": {

                corto: "Customs",

                icono: "🏘️",

                color: "#fb923c"
            }
        };

        const ranking = filas.map((fila, indice) => {

            const [nombre, ingresos] = fila;

            const equipo = equipos[nombre] || {

                corto: nombre,

                icono: "🏢",

                color: "#94a3b8"
            };

            return {

                nombre,

                ingresos: Number(ingresos),

                posicion: indice + 1,

                porcentaje: total > 0
                    ? Number(ingresos) / total * 100
                    : 0,

                rendimiento: maximo > 0
                    ? Number(ingresos) / maximo * 100
                    : 0,

                ...equipo
            };
        });

        const ganador = ranking[0];

        const medallas = ["🥇", "🥈", "🥉"];

        const estado = document.querySelector(
            ".league-estado"
        );

        if (estado) {

            estado.textContent =
                "CLASIFICACIÓN OFICIAL GENERADA";

            estado.classList.add("completado");
        }

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <section class="league-campeon">

                <span class="league-subtitulo">

                    BUSINESS LEAGUE · CHAMPION

                </span>

                <div class="league-copa-final">

                    🏆

                </div>

                <small>EL REY DE LOS CONCESIONARIOS</small>

                <h2>

                    ${this.escapar(ganador.corto)}

                </h2>

                <p>

                    ${this.escapar(ganador.nombre)}

                </p>

                <strong class="league-premio">

                    ${this.dinero(ganador.ingresos)}

                </strong>

                <span class="league-cuota-ganador">

                    ${ganador.porcentaje.toFixed(1)}%

                    DE LA FACTURACIÓN TOTAL

                </span>

            </section>

            <section class="league-podio-panel">

                <span class="league-subtitulo">

                    OFFICIAL RESULTS

                </span>

                <h3>EL PODIO</h3>

                <div class="league-podio">

                    ${[ranking[1], ranking[0], ranking[2]]
                        .filter(Boolean)
                        .map(equipo => `

                        <article
                            class="league-puesto puesto-${equipo.posicion}"
                            style="--equipo:${equipo.color}">

                            <div class="league-puesto-medalla">

                                ${medallas[equipo.posicion - 1]}

                            </div>

                            <span class="league-puesto-icono">

                                ${equipo.icono}

                            </span>

                            <h4>

                                ${this.escapar(equipo.corto)}

                            </h4>

                            <strong>

                                ${this.dinero(equipo.ingresos)}

                            </strong>

                            <div class="league-pedestal">

                                ${equipo.posicion}

                            </div>

                        </article>

                    `).join("")}

                </div>

            </section>

            <section class="league-grafico-panel">

                <span class="league-subtitulo">

                    PERFORMANCE ANALYSIS

                </span>

                <h3>RENDIMIENTO COMERCIAL</h3>

                <p>

                    Comparación de ingresos por concesionario.

                </p>

                <div class="league-barras">

                    ${ranking.map(equipo => `

                        <article class="league-barra-fila"
                                 style="--equipo:${equipo.color}">

                            <div class="league-barra-info">

                                <strong>

                                    ${equipo.icono}

                                    ${this.escapar(equipo.corto)}

                                </strong>

                                <span>

                                    ${this.dinero(equipo.ingresos)}

                                </span>

                            </div>

                            <div class="league-barra-fondo">

                                <div
                                    class="league-barra-relleno"
                                    style="width:${equipo.rendimiento}%">

                                </div>

                            </div>

                            <small>

                                ${equipo.porcentaje.toFixed(1)}%

                                de los ingresos totales

                            </small>

                        </article>

                    `).join("")}

                </div>

                <div class="league-total">

                    <span>FACTURACIÓN TOTAL</span>

                    <strong>

                        ${this.dinero(total)}

                    </strong>

                </div>

            </section>

            <section class="league-cuotas-panel">

                <span class="league-subtitulo">

                    MARKET SHARE

                </span>

                <h3>REPARTO DE LA FACTURACIÓN</h3>

                <div class="league-cuotas-barra">

                    ${ranking.map(equipo => `

                        <div
                            style="
                                width:${equipo.porcentaje}%;
                                background:${equipo.color};
                            "
                            title="${this.escapar(equipo.corto)}:
                                ${equipo.porcentaje.toFixed(1)}%">

                        </div>

                    `).join("")}

                </div>

                <div class="league-cuotas-leyenda">

                    ${ranking.map(equipo => `

                        <div>

                            <span
                                style="background:${equipo.color}">

                            </span>

                            <strong>

                                ${this.escapar(equipo.corto)}

                            </strong>

                            <small>

                                ${equipo.porcentaje.toFixed(1)}%

                            </small>

                        </div>

                    `).join("")}

                </div>

            </section>

            <section class="league-aprendizaje">

                <h3>DOMINIO DE SQL</h3>

                <p>

                    Has combinado diferentes técnicas SQL

                    para resolver un problema empresarial.

                </p>

                <div>

                    <span>✓ INNER JOIN</span>

                    <span>✓ SUM()</span>

                    <span>✓ GROUP BY</span>

                    <span>✓ ORDER BY</span>

                </div>

                <p>

                    Las bases de datos no solo almacenan

                    información: también permiten analizarla

                    y tomar decisiones fundamentadas.

                </p>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Dante">

                <div>

                    <strong>Dante</strong>

                    <p>

                        Increíble trabajo.

                        Has convertido nuestros datos

                        en información realmente útil.

                        No eres un simple programador.

                        Eres un especialista en SQL.

                        Conozco a alguien que necesita

                        exactamente a una persona como tú.

                        Se llama Victoria.

                        Prepárate, porque ella juega

                        en otra liga.

                    </p>

                </div>

            </div>

        `;
    }
});


// ==========================================
// ACTIVAR EL QUINTO RETO
// ==========================================

Missions.registro.dante.retos.find(

    reto => reto.id === 5

).render = () => DanteGame.mostrarReto5();
