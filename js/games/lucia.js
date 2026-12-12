
// ==========================================
// GRAND THEFT DATA VI
// JUEGO 1 - LUCIA'S CUSTOMS
// ==========================================

const LuciaGame = {

    avatar: "assets/avatares/FOTO_PERFIL_LUCIA.webp",

    campos: [

        { id: "nombre", tabla: "clientes" },

        { id: "telefono", tabla: "clientes" },

        { id: "email", tabla: "clientes" },

        { id: "matricula", tabla: "vehiculos" },

        { id: "marca", tabla: "vehiculos" },

        { id: "modelo", tabla: "vehiculos" },

        { id: "fecha", tabla: "reparaciones" },

        { id: "coste", tabla: "reparaciones" },

        { id: "descripcion", tabla: "reparaciones" }
    ],

    asignaciones: {},

    seleccionado: null,

    ordenCampos: [],

    resuelto: false,


    // ======================================
    // RETO 1 - CLASIFICAR CAMPOS
    // ======================================

    mostrarReto1() {

        this.asignaciones = {};

        this.seleccionado = null;

        this.resuelto = false;

        this.ordenCampos = [...this.campos];

        // Mezclar los campos mediante Fisher-Yates.

        for (
            let i = this.ordenCampos.length - 1;
            i > 0;
            i--
        ) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [
                this.ordenCampos[i],
                this.ordenCampos[j]
            ] = [
                this.ordenCampos[j],
                this.ordenCampos[i]
            ];
        }

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 01 · 50 XP

            </span>

            <h3>Caos en el taller</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Lucía">

                <div>

                    <strong>Lucía</strong>

                    <p>

                        Tengo los datos de todo el taller

                        mezclados. Clientes, coches,

                        reparaciones... ¡Un desastre!

                        Necesito que los organices antes

                        de que perdamos más información.

                    </p>

                </div>

            </div>

            <p class="mision-descripcion">

                Clasifica los nueve campos en la tabla

                a la que pertenecen. Puedes arrastrarlos

                o seleccionar un campo y pulsar su destino.

            </p>

            <section class="lucia-bandeja">

                <h4>

                    📂 DATOS SIN CLASIFICAR

                    · <span id="lucia-contador">0/9</span>

                </h4>

                <button class="mision-boton lucia-destino"
                        data-destino-campo="bandeja">

                    DEVOLVER CAMPO A LA BANDEJA

                </button>

                <div id="lucia-zona-bandeja"
                     class="lucia-campos"
                     data-zona="bandeja">

                </div>

            </section>

            <div class="lucia-tablas">

                <section class="lucia-tabla"
                         data-zona="clientes">

                    <h4>👤 clientes</h4>

                    <p>Información de las personas.</p>

                    <button class="mision-boton lucia-destino"
                            data-destino-campo="clientes">

                        COLOCAR AQUÍ

                    </button>

                    <div id="lucia-zona-clientes"
                         class="lucia-campos">

                    </div>

                </section>

                <section class="lucia-tabla"
                         data-zona="vehiculos">

                    <h4>🚗 vehiculos</h4>

                    <p>Información de los automóviles.</p>

                    <button class="mision-boton lucia-destino"
                            data-destino-campo="vehiculos">

                        COLOCAR AQUÍ

                    </button>

                    <div id="lucia-zona-vehiculos"
                         class="lucia-campos">

                    </div>

                </section>

                <section class="lucia-tabla"
                         data-zona="reparaciones">

                    <h4>🔧 reparaciones</h4>

                    <p>Información de las intervenciones.</p>

                    <button class="mision-boton lucia-destino"
                            data-destino-campo="reparaciones">

                        COLOCAR AQUÍ

                    </button>

                    <div id="lucia-zona-reparaciones"
                         class="lucia-campos">

                    </div>

                </section>

            </div>

            <div class="mision-controles">

                <button id="lucia-comprobar"
                        class="mision-boton principal-mision">

                    COMPROBAR ORGANIZACIÓN

                </button>

                <button id="lucia-pista"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

                <button id="lucia-reiniciar"
                        class="mision-boton">

                    ↻ REINICIAR RETO

                </button>

            </div>

        `;

        this.configurarZonas();

        this.renderizarCampos();

        document.getElementById("lucia-comprobar")
            .addEventListener("click", () => {

                this.comprobarReto1();
            });

        document.getElementById("lucia-pista")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Piensa en qué entidad describe cada " +

                    "campo. ¿Es una característica de una " +

                    "persona, de un vehículo o de un trabajo " +

                    "realizado en el taller?",

                    "pista"
                );
            });

        document.getElementById("lucia-reiniciar")
            .addEventListener("click", () => {

                Missions.mostrarReto(1);
            });
    },


    // ======================================
    // MOSTRAR LOS CAMPOS
    // ======================================

    renderizarCampos() {

        const zonas = [

            "bandeja",

            "clientes",

            "vehiculos",

            "reparaciones"
        ];

        zonas.forEach(zona => {

            document.getElementById(
                `lucia-zona-${zona}`
            ).innerHTML = "";
        });

        this.ordenCampos.forEach(campo => {

            const destino =
                this.asignaciones[campo.id] || "bandeja";

            const boton = document.createElement("button");

            boton.className = "lucia-campo";

            boton.textContent = campo.id;

            boton.draggable = !this.resuelto;

            boton.disabled = this.resuelto;

            boton.dataset.campo = campo.id;

            boton.setAttribute(
                "aria-pressed",
                String(this.seleccionado === campo.id)
            );

            if (this.seleccionado === campo.id) {

                boton.classList.add("seleccionado");
            }

            boton.addEventListener("click", () => {

                if (this.resuelto) return;

                this.seleccionado =

                    this.seleccionado === campo.id

                        ? null

                        : campo.id;

                Missions.contenido
                    .querySelectorAll(".lucia-campo")
                    .forEach(elemento => {

                        const activo =

                            elemento.dataset.campo ===

                            this.seleccionado;

                        elemento.classList.toggle(
                            "seleccionado",
                            activo
                        );

                        elemento.setAttribute(
                            "aria-pressed",
                            String(activo)
                        );
                    });
            });

            boton.addEventListener(
                "dragstart",
                evento => {

                    if (this.resuelto) {

                        evento.preventDefault();

                        return;
                    }

                    evento.dataTransfer.setData(
                        "text/plain",
                        campo.id
                    );

                    evento.dataTransfer.effectAllowed =
                        "move";

                    boton.classList.add("arrastrando");
                }
            );

            boton.addEventListener("dragend", () => {

                boton.classList.remove("arrastrando");
            });

            document.getElementById(
                `lucia-zona-${destino}`
            ).appendChild(boton);
        });

        document.getElementById(
            "lucia-contador"
        ).textContent =

            `${Object.keys(this.asignaciones).length}/9`;
    },


    // ======================================
    // CONFIGURAR DESTINOS
    // ======================================

    configurarZonas() {

        Missions.contenido
            .querySelectorAll("[data-zona]")
            .forEach(zona => {

                zona.addEventListener(
                    "dragover",
                    evento => {

                        if (this.resuelto) return;

                        evento.preventDefault();

                        zona.classList.add("sobre");
                    }
                );

                zona.addEventListener(
                    "dragleave",
                    evento => {

                        if (!zona.contains(
                            evento.relatedTarget
                        )) {

                            zona.classList.remove("sobre");
                        }
                    }
                );

                zona.addEventListener(
                    "drop",
                    evento => {

                        evento.preventDefault();

                        zona.classList.remove("sobre");

                        if (this.resuelto) return;

                        const campo =
                            evento.dataTransfer.getData(
                                "text/plain"
                            );

                        this.moverCampo(
                            campo,
                            zona.dataset.zona
                        );
                    }
                );
            });

        Missions.contenido
            .querySelectorAll("[data-destino-campo]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    if (this.resuelto) return;

                    if (!this.seleccionado) {

                        Missions.mostrarFeedback(

                            "Selecciona primero un campo.",

                            "pista"
                        );

                        return;
                    }

                    this.moverCampo(

                        this.seleccionado,

                        boton.dataset.destinoCampo
                    );
                });
            });
    },


    // ======================================
    // MOVER CAMPO
    // ======================================

    moverCampo(campo, destino) {

        if (this.resuelto) return;

        if (!this.campos.some(c => c.id === campo)) {

            return;
        }

        const destinos = [

            "bandeja",

            "clientes",

            "vehiculos",

            "reparaciones"
        ];

        if (!destinos.includes(destino)) return;

        if (destino === "bandeja") {

            delete this.asignaciones[campo];

        } else {

            this.asignaciones[campo] = destino;
        }

        this.seleccionado = null;

        Missions.ocultarFeedback();

        this.renderizarCampos();
    },


    // ======================================
    // VALIDAR RETO 1
    // ======================================

    comprobarReto1() {

        if (this.resuelto) return;

        if (
            Object.keys(this.asignaciones).length !==
            this.campos.length
        ) {

            Missions.mostrarFeedback(

                "Todavía quedan campos sin clasificar. " +

                "Organiza los nueve antes de comprobar.",

                "error"
            );

            return;
        }

        const correctos = this.campos.filter(

            campo =>

                this.asignaciones[campo.id] === campo.tabla
        );

        if (correctos.length !== this.campos.length) {

            Missions.mostrarFeedback(

                `Has colocado correctamente ${correctos.length} ` +

                `de ${this.campos.length} campos. ` +

                "Revisa las entidades y vuelve a intentarlo.",

                "error"
            );

            return;
        }

        this.resuelto = true;

        this.renderizarCampos();

        document.getElementById(
            "lucia-comprobar"
        ).disabled = true;

        Missions.contenido
            .querySelectorAll("[data-destino-campo]")
            .forEach(boton => {

                boton.disabled = true;
            });

        Missions.completarReto();
    }
};


// ==========================================
// REGISTRAR MISION DE LUCIA
// ==========================================

Missions.registrar({

    id: "lucia",

    personaje: "Lucía",

    empresa: "LUCIA'S CUSTOMS",

    titulo: "Los cimientos del imperio",

    subtitulo: "Misión 01 · Diseño de bases de datos",

    avatar: LuciaGame.avatar,

    color: "#ff329d",

    dinero: 1000,

    xp: 300,

    siguiente: "dante",

    descripcion:

        "El taller de Lucía está creciendo, pero su " +

        "sistema de organización de datos es un desastre. " +

        "Necesita una base de datos relacional que le " +

        "permita gestionar clientes, vehículos y reparaciones.",

    mensaje:

        "Me han dicho que sabes de informática. " +

        "Si consigues poner orden en mi negocio, " +

        "te pagaré bien. Demuéstrame de qué eres capaz.",

    mensajeFinal:

        "¡Impresionante! Ahora sí puedo gestionar el taller " +

        "como una profesional. Te has ganado tu recompensa. " +

        "Hablaré de ti con Dante, seguro que tiene trabajo.",

    objetivos: [

        "01. Organizar la información en tablas.",

        "02. Seleccionar tipos de datos y claves.",

        "03. Establecer relaciones entre entidades.",

        "04. Crear una base de datos mediante SQL."
    ],

    retos: [

        {
            id: 1,

            nombreCorto: "Organizar",

            titulo: "Caos en el taller",

            xp: 50,

            render: () => LuciaGame.mostrarReto1()
        },

        {
            id: 2,

            nombreCorto: "Identificar",

            titulo: "La identidad de los datos",

            xp: 75,

            render: null
        },

        {
            id: 3,

            nombreCorto: "Relacionar",

            titulo: "Conectando el taller",

            xp: 75,

            render: null
        },

        {
            id: 4,

            nombreCorto: "Construir",

            titulo: "Construye el sistema",

            xp: 100,

            render: null
        }
    ]
});

// ==========================================
// RETO 2 - LA IDENTIDAD DE LOS DATOS
// ==========================================

Object.assign(LuciaGame, {

    esquema: [

        {
            nombre: "clientes",
            icono: "👤",
            campos: [

                {
                    nombre: "id_cliente",
                    tipo: "INTEGER",
                    clave: "PK"
                },

                {
                    nombre: "nombre",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "telefono",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "email",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                }
            ]
        },

        {
            nombre: "vehiculos",
            icono: "🚗",
            campos: [

                {
                    nombre: "id_vehiculo",
                    tipo: "INTEGER",
                    clave: "PK"
                },

                {
                    nombre: "matricula",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "marca",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "modelo",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "id_cliente",
                    tipo: "INTEGER",
                    clave: "FK"
                }
            ]
        },

        {
            nombre: "reparaciones",
            icono: "🔧",
            campos: [

                {
                    nombre: "id_reparacion",
                    tipo: "INTEGER",
                    clave: "PK"
                },

                {
                    nombre: "id_vehiculo",
                    tipo: "INTEGER",
                    clave: "FK"
                },

                {
                    nombre: "fecha",
                    tipo: "DATE",
                    clave: "NINGUNA"
                },

                {
                    nombre: "descripcion",
                    tipo: "VARCHAR",
                    clave: "NINGUNA"
                },

                {
                    nombre: "coste",
                    tipo: "DECIMAL",
                    clave: "NINGUNA"
                }
            ]
        }
    ],


    // ======================================
    // MOSTRAR RETO 2
    // ======================================

    mostrarReto2() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 02 · 75 XP

            </span>

            <h3>La identidad de los datos</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Lucía">

                <div>

                    <strong>Lucía</strong>

                    <p>

                        ¡Mucho mejor! Pero todavía tenemos

                        un problema. Necesito identificar

                        a cada cliente y cada coche sin

                        confundirlos. Además, no quiero

                        que alguien introduzca letras

                        donde debería ir un precio.

                        ¿Puedes configurar las tablas?

                    </p>

                </div>

            </div>

            <p class="mision-descripcion">

                Configura el tipo de dato y la función

                de cada campo. Utiliza INTEGER para

                los identificadores, VARCHAR para

                textos, DATE para fechas y DECIMAL

                para importes monetarios.

            </p>

            <div class="lucia-leyenda-claves">

                <span>🔑 PK · Clave primaria</span>

                <span>🔗 FK · Clave foránea</span>

                <span>— Campo ordinario</span>

            </div>

            <div class="lucia-config-progreso">

                CAMPOS CONFIGURADOS

                <strong id="lucia-config-contador">

                    0 / 14

                </strong>

            </div>

            <div class="lucia-configurador">

                ${this.esquema.map(tabla => `

                    <section class="lucia-config-tabla">

                        <header>

                            <span>

                                ${tabla.icono}

                                ${tabla.nombre}

                            </span>

                            <small>

                                ${tabla.campos.length} campos

                            </small>

                        </header>

                        <div class="lucia-config-cabecera">

                            <span>CAMPO</span>

                            <span>TIPO DE DATO</span>

                            <span>CLAVE</span>

                        </div>

                        ${tabla.campos.map(campo => `

                            <div class="lucia-config-fila"
                                 data-tabla="${tabla.nombre}"
                                 data-campo="${campo.nombre}">

                                <code>

                                    ${campo.nombre}

                                </code>

                                <select
                                    class="lucia-select tipo-dato"
                                    aria-label="Tipo de dato de
                                    ${tabla.nombre}.${campo.nombre}">

                                    <option value="">

                                        Seleccionar

                                    </option>

                                    <option value="INTEGER">

                                        INTEGER

                                    </option>

                                    <option value="VARCHAR">

                                        VARCHAR

                                    </option>

                                    <option value="DECIMAL">

                                        DECIMAL

                                    </option>

                                    <option value="DATE">

                                        DATE

                                    </option>

                                </select>

                                <select
                                    class="lucia-select tipo-clave"
                                    aria-label="Clave de
                                    ${tabla.nombre}.${campo.nombre}">

                                    <option value="">

                                        Seleccionar

                                    </option>

                                    <option value="PK">

                                        PRIMARY KEY

                                    </option>

                                    <option value="FK">

                                        FOREIGN KEY

                                    </option>

                                    <option value="NINGUNA">

                                        Ninguna

                                    </option>

                                </select>

                            </div>

                        `).join("")}

                    </section>

                `).join("")}

            </div>

            <div class="mision-controles">

                <button id="lucia-validar-esquema"
                        class="mision-boton principal-mision">

                    COMPROBAR ESTRUCTURA

                </button>

                <button id="lucia-pista-esquema"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

                <button id="lucia-reset-esquema"
                        class="mision-boton">

                    ↻ REINICIAR RETO

                </button>

            </div>

        `;

        Missions.contenido
            .querySelectorAll(".lucia-select")
            .forEach(select => {

                select.addEventListener("change", () => {

                    select.classList.remove(
                        "dato-correcto",
                        "dato-incorrecto"
                    );

                    this.actualizarConfiguracion();

                    Missions.ocultarFeedback();
                });
            });

        document.getElementById("lucia-validar-esquema")
            .addEventListener("click", () => {

                this.comprobarReto2();
            });

        document.getElementById("lucia-pista-esquema")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Cada tabla necesita un identificador " +

                    "propio como clave primaria. Cuando " +

                    "un identificador pertenece a otra " +

                    "tabla, funciona como clave foránea. " +

                    "Recuerda que los teléfonos y las " +

                    "matrículas son textos, no cantidades.",

                    "pista"
                );
            });

        document.getElementById("lucia-reset-esquema")
            .addEventListener("click", () => {

                Missions.mostrarReto(2);
            });
    },


    // ======================================
    // CONTADOR DE CAMPOS CONFIGURADOS
    // ======================================

    actualizarConfiguracion() {

        const filas = Missions.contenido
            .querySelectorAll(".lucia-config-fila");

        let configurados = 0;

        filas.forEach(fila => {

            const tipo = fila.querySelector(
                ".tipo-dato"
            ).value;

            const clave = fila.querySelector(
                ".tipo-clave"
            ).value;

            if (tipo && clave) {

                configurados++;
            }
        });

        document.getElementById(
            "lucia-config-contador"
        ).textContent = `${configurados} / ${filas.length}`;
    },


    // ======================================
    // VALIDAR RETO 2
    // ======================================

    comprobarReto2() {

        const filas = Missions.contenido
            .querySelectorAll(".lucia-config-fila");

        let erroresTipo = 0;

        let erroresClave = 0;

        let incompletos = 0;

        filas.forEach(fila => {

            const tabla = this.esquema.find(

                t => t.nombre === fila.dataset.tabla
            );

            const campo = tabla.campos.find(

                c => c.nombre === fila.dataset.campo
            );

            const tipo = fila.querySelector(
                ".tipo-dato"
            );

            const clave = fila.querySelector(
                ".tipo-clave"
            );

            if (!tipo.value || !clave.value) {

                incompletos++;
            }

            const tipoCorrecto =
                tipo.value === campo.tipo;

            const claveCorrecta =
                clave.value === campo.clave;

            tipo.classList.toggle(
                "dato-correcto",
                tipoCorrecto
            );

            tipo.classList.toggle(
                "dato-incorrecto",
                !tipoCorrecto
            );

            clave.classList.toggle(
                "dato-correcto",
                claveCorrecta
            );

            clave.classList.toggle(
                "dato-incorrecto",
                !claveCorrecta
            );

            if (!tipoCorrecto) erroresTipo++;

            if (!claveCorrecta) erroresClave++;
        });

        if (incompletos > 0) {

            Missions.mostrarFeedback(

                `Todavía tienes ${incompletos} campos ` +

                "sin configurar completamente.",

                "error"
            );

            return;
        }

        if (erroresTipo || erroresClave) {

            Missions.mostrarFeedback(

                `Revisa ${erroresTipo} tipos de datos y ` +

                `${erroresClave} claves. Los campos ` +

                "marcados en rojo necesitan corregirse.",

                "error"
            );

            return;
        }

        Missions.contenido
            .querySelectorAll(".lucia-select")
            .forEach(select => {

                select.disabled = true;
            });

        document.getElementById(
            "lucia-validar-esquema"
        ).disabled = true;

        Missions.completarReto();
    }
});


// ==========================================
// ACTIVAR RETO 2
// ==========================================

Missions.registro.lucia.retos.find(

    reto => reto.id === 2

).render = () => LuciaGame.mostrarReto2();


// ==========================================
// RETO 3 - CONECTANDO EL TALLER
// ==========================================

Object.assign(LuciaGame, {

    relaciones: [],

    origenRelacion: null,

    destinoRelacion: null,

    relacionesResueltas: false,

    observadorRelaciones: null,


    // ======================================
    // MOSTRAR RETO 3
    // ======================================

    mostrarReto3() {

        this.observadorRelaciones?.disconnect();

        this.relaciones = [];

        this.origenRelacion = null;

        this.destinoRelacion = null;

        this.relacionesResueltas = false;

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 03 · 75 XP

            </span>

            <h3>Conectando el taller</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Lucía">

                <div>

                    <strong>Lucía</strong>

                    <p>

                        Las tablas ya tienen buena pinta.

                        Pero necesito saber de quién es

                        cada coche y qué reparaciones

                        se le han hecho. Un cliente puede

                        tener varios vehículos y cada

                        vehículo puede pasar varias veces

                        por el taller.

                        ¡Conecta toda esa información!

                    </p>

                </div>

            </div>

            <p class="mision-descripcion">

                Selecciona primero el campo de origen

                y después el campo de destino.

                Elige la cardinalidad y pulsa

                CREAR RELACIÓN.

                Debes construir dos relaciones.

            </p>

            <div class="lucia-diagrama-scroll">

                <div id="lucia-diagrama"
                     class="lucia-diagrama">

                    <svg id="lucia-conexiones"
                         aria-hidden="true">

                    </svg>

                    ${this.esquema.map(tabla => `

                        <section class="lucia-entidad">

                            <header>

                                ${tabla.icono}

                                ${tabla.nombre}

                            </header>

                            ${tabla.campos.map(campo => `

                                <button
                                    class="lucia-entidad-campo"
                                    data-entidad="${tabla.nombre}"
                                    data-atributo="${campo.nombre}">

                                    <span>

                                        ${campo.clave === "PK"
                                            ? "🔑"
                                            : campo.clave === "FK"
                                                ? "🔗"
                                                : "·"}

                                        ${campo.nombre}

                                    </span>

                                    <small>

                                        ${campo.clave === "NINGUNA"
                                            ? ""
                                            : campo.clave}

                                    </small>

                                </button>

                            `).join("")}

                        </section>

                    `).join("")}

                </div>

            </div>

            <section class="lucia-constructor">

                <h4>CONFIGURAR RELACIÓN</h4>

                <div class="lucia-constructor-grid">

                    <div class="lucia-constructor-campo">

                        <small>ORIGEN</small>

                        <strong id="lucia-rel-origen">

                            Sin seleccionar

                        </strong>

                    </div>

                    <div class="lucia-constructor-campo">

                        <label for="lucia-cardinalidad">

                            CARDINALIDAD

                        </label>

                        <select id="lucia-cardinalidad"
                                class="lucia-select">

                            <option value="">

                                Seleccionar

                            </option>

                            <option value="1:1">

                                1 : 1

                            </option>

                            <option value="1:N">

                                1 : N

                            </option>

                            <option value="N:1">

                                N : 1

                            </option>

                            <option value="N:M">

                                N : M

                            </option>

                        </select>

                    </div>

                    <div class="lucia-constructor-campo">

                        <small>DESTINO</small>

                        <strong id="lucia-rel-destino">

                            Sin seleccionar

                        </strong>

                    </div>

                </div>

                <div class="mision-controles">

                    <button id="lucia-crear-relacion"
                            class="mision-boton principal-mision">

                        + CREAR RELACIÓN

                    </button>

                    <button id="lucia-limpiar-seleccion"
                            class="mision-boton">

                        LIMPIAR SELECCIÓN

                    </button>

                </div>

            </section>

            <section class="lucia-relaciones-panel">

                <h4>

                    RELACIONES CREADAS

                    · <span id="lucia-rel-contador">0/2</span>

                </h4>

                <div id="lucia-lista-relaciones">

                    Todavía no has creado ninguna relación.

                </div>

            </section>

            <div class="mision-controles">

                <button id="lucia-validar-relaciones"
                        class="mision-boton principal-mision">

                    COMPROBAR MODELO RELACIONAL

                </button>

                <button id="lucia-pista-relaciones"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

                <button id="lucia-reset-relaciones"
                        class="mision-boton">

                    ↻ REINICIAR RETO

                </button>

            </div>

        `;

        Missions.contenido
            .querySelectorAll(".lucia-entidad-campo")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.seleccionarCampoRelacion(

                        boton.dataset.entidad,

                        boton.dataset.atributo
                    );
                });
            });

        document.getElementById("lucia-crear-relacion")
            .addEventListener("click", () => {

                this.crearRelacion();
            });

        document.getElementById("lucia-limpiar-seleccion")
            .addEventListener("click", () => {

                this.limpiarSeleccionRelacion();
            });

        document.getElementById("lucia-validar-relaciones")
            .addEventListener("click", () => {

                this.comprobarReto3();
            });

        document.getElementById("lucia-pista-relaciones")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Un cliente puede tener muchos vehículos, " +

                    "pero cada vehículo pertenece a un cliente. " +

                    "Un vehículo puede tener muchas reparaciones, " +

                    "pero cada reparación corresponde a un vehículo. " +

                    "Busca las claves que permiten conectar " +

                    "esas entidades.",

                    "pista"
                );
            });

        document.getElementById("lucia-reset-relaciones")
            .addEventListener("click", () => {

                Missions.mostrarReto(3);
            });

        // Redibujar conexiones si cambia el tamaño
        // del diagrama.

        this.observadorRelaciones = new ResizeObserver(

            () => this.dibujarRelaciones()
        );

        this.observadorRelaciones.observe(

            document.getElementById("lucia-diagrama")
        );
    },


    // ======================================
    // SELECCIONAR CAMPOS
    // ======================================

    seleccionarCampoRelacion(tabla, campo) {

        if (this.relacionesResueltas) return;

        const seleccion = {

            tabla: tabla,

            campo: campo
        };

        if (

            !this.origenRelacion ||

            this.destinoRelacion

        ) {

            this.origenRelacion = seleccion;

            this.destinoRelacion = null;

        } else {

            if (

                this.origenRelacion.tabla === tabla &&

                this.origenRelacion.campo === campo

            ) {

                this.limpiarSeleccionRelacion();

                return;
            }

            this.destinoRelacion = seleccion;
        }

        this.actualizarSeleccionRelacion();

        Missions.ocultarFeedback();
    },


    actualizarSeleccionRelacion() {

        const origen = document.getElementById(
            "lucia-rel-origen"
        );

        const destino = document.getElementById(
            "lucia-rel-destino"
        );

        origen.textContent = this.origenRelacion

            ? `${this.origenRelacion.tabla}.` +
              this.origenRelacion.campo

            : "Sin seleccionar";

        destino.textContent = this.destinoRelacion

            ? `${this.destinoRelacion.tabla}.` +
              this.destinoRelacion.campo

            : "Sin seleccionar";

        Missions.contenido
            .querySelectorAll(".lucia-entidad-campo")
            .forEach(boton => {

                const tabla = boton.dataset.entidad;

                const campo = boton.dataset.atributo;

                const esOrigen =

                    this.origenRelacion?.tabla === tabla &&

                    this.origenRelacion?.campo === campo;

                const esDestino =

                    this.destinoRelacion?.tabla === tabla &&

                    this.destinoRelacion?.campo === campo;

                boton.classList.toggle(
                    "rel-origen",
                    esOrigen
                );

                boton.classList.toggle(
                    "rel-destino",
                    esDestino
                );

                boton.setAttribute(
                    "aria-pressed",
                    String(esOrigen || esDestino)
                );
            });
    },


    limpiarSeleccionRelacion() {

        this.origenRelacion = null;

        this.destinoRelacion = null;

        document.getElementById(
            "lucia-cardinalidad"
        ).value = "";

        this.actualizarSeleccionRelacion();
    },


    // ======================================
    // CREAR RELACION
    // ======================================

    crearRelacion() {

        if (this.relacionesResueltas) return;

        const cardinalidad = document.getElementById(

            "lucia-cardinalidad"

        ).value;

        if (

            !this.origenRelacion ||

            !this.destinoRelacion ||

            !cardinalidad

        ) {

            Missions.mostrarFeedback(

                "Selecciona los dos campos y " +

                "establece la cardinalidad.",

                "error"
            );

            return;
        }

        if (

            this.origenRelacion.tabla ===

            this.destinoRelacion.tabla

        ) {

            Missions.mostrarFeedback(

                "En este ejercicio debes relacionar " +

                "campos de dos tablas diferentes.",

                "error"
            );

            return;
        }

        if (this.relaciones.length >= 2) {

            Missions.mostrarFeedback(

                "El modelo necesita dos relaciones. " +

                "Elimina una si quieres modificarla.",

                "error"
            );

            return;
        }

        const nueva = {

            origen: { ...this.origenRelacion },

            destino: { ...this.destinoRelacion },

            cardinalidad: cardinalidad
        };

        const duplicada = this.relaciones.some(rel => {

            const directa =

                rel.origen.tabla === nueva.origen.tabla &&

                rel.origen.campo === nueva.origen.campo &&

                rel.destino.tabla === nueva.destino.tabla &&

                rel.destino.campo === nueva.destino.campo;

            const inversa =

                rel.origen.tabla === nueva.destino.tabla &&

                rel.origen.campo === nueva.destino.campo &&

                rel.destino.tabla === nueva.origen.tabla &&

                rel.destino.campo === nueva.origen.campo;

            return directa || inversa;
        });

        if (duplicada) {

            Missions.mostrarFeedback(

                "Ya existe una conexión entre esos campos.",

                "error"
            );

            return;
        }

        this.relaciones.push(nueva);

        this.limpiarSeleccionRelacion();

        this.mostrarListaRelaciones();

        this.dibujarRelaciones();

        Missions.ocultarFeedback();
    },


    // ======================================
    // LISTADO DE RELACIONES
    // ======================================

    mostrarListaRelaciones() {

        const contenedor = document.getElementById(
            "lucia-lista-relaciones"
        );

        document.getElementById(
            "lucia-rel-contador"
        ).textContent = `${this.relaciones.length}/2`;

        if (!this.relaciones.length) {

            contenedor.textContent =
                "Todavía no has creado ninguna relación.";

            return;
        }

        contenedor.innerHTML = this.relaciones.map(

            (relacion, indice) => `

                <div class="lucia-relacion-item">

                    <div>

                        <code>

                            ${relacion.origen.tabla}.

                            ${relacion.origen.campo}

                        </code>

                        <span class="lucia-cardinalidad-badge">

                            ${relacion.cardinalidad}

                        </span>

                        <code>

                            ${relacion.destino.tabla}.

                            ${relacion.destino.campo}

                        </code>

                    </div>

                    <button class="mision-boton"
                            data-eliminar-relacion="${indice}"
                            ${this.relacionesResueltas
                                ? "disabled"
                                : ""}>

                        ✕ ELIMINAR

                    </button>

                </div>

            `

        ).join("");

        contenedor
            .querySelectorAll("[data-eliminar-relacion]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    if (this.relacionesResueltas) return;

                    this.relaciones.splice(

                        Number(boton.dataset.eliminarRelacion),

                        1
                    );

                    this.mostrarListaRelaciones();

                    this.dibujarRelaciones();

                    Missions.ocultarFeedback();
                });
            });
    },


    // ======================================
    // DIBUJAR CONEXIONES SVG
    // ======================================

    dibujarRelaciones() {

        const diagrama = document.getElementById(
            "lucia-diagrama"
        );

        const svg = document.getElementById(
            "lucia-conexiones"
        );

        if (!diagrama || !svg) {

            this.observadorRelaciones?.disconnect();

            return;
        }

        svg.innerHTML = "";

        const ancho = diagrama.clientWidth;

        const alto = diagrama.clientHeight;

        if (!ancho || !alto) return;

        svg.setAttribute(
            "viewBox",
            `0 0 ${ancho} ${alto}`
        );

        const referencia =
            diagrama.getBoundingClientRect();

        const ns = "http://www.w3.org/2000/svg";

        this.relaciones.forEach((relacion, indice) => {

            const buscarCampo = extremo =>

                diagrama.querySelector(

                    `[data-entidad="${extremo.tabla}"]` +

                    `[data-atributo="${extremo.campo}"]`
                );

            const origen = buscarCampo(relacion.origen);

            const destino = buscarCampo(relacion.destino);

            if (!origen || !destino) return;

            const a = origen.getBoundingClientRect();

            const b = destino.getBoundingClientRect();

            const izquierda = a.left < b.left;

            const x1 =

                (izquierda ? a.right : a.left) -

                referencia.left;

            const y1 =

                a.top + a.height / 2 -

                referencia.top;

            const x2 =

                (izquierda ? b.left : b.right) -

                referencia.left;

            const y2 =

                b.top + b.height / 2 -

                referencia.top;

            const medio = (x1 + x2) / 2;

            const color = this.relacionesResueltas

                ? "#4ade80"

                : indice === 0

                    ? "#00e5ff"

                    : "#ff329d";

            const linea = document.createElementNS(

                ns,

                "path"
            );

            linea.setAttribute(

                "d",

                `M ${x1} ${y1} ` +

                `C ${medio} ${y1}, ` +

                `${medio} ${y2}, ${x2} ${y2}`
            );

            linea.setAttribute("fill", "none");

            linea.setAttribute("stroke", color);

            linea.setAttribute("stroke-width", "3");

            svg.appendChild(linea);

            const extremos = [

                { x: x1, y: y1 },

                { x: x2, y: y2 }
            ];

            extremos.forEach(punto => {

                const circulo = document.createElementNS(

                    ns,

                    "circle"
                );

                circulo.setAttribute("cx", punto.x);

                circulo.setAttribute("cy", punto.y);

                circulo.setAttribute("r", "4");

                circulo.setAttribute("fill", color);

                svg.appendChild(circulo);
            });

            const etiqueta = document.createElementNS(

                ns,

                "text"
            );

            etiqueta.setAttribute("x", medio);

            etiqueta.setAttribute(
                "y",
                (y1 + y2) / 2 - 12
            );

            etiqueta.setAttribute("fill", color);

            etiqueta.setAttribute(
                "text-anchor",
                "middle"
            );

            etiqueta.setAttribute("font-size", "13");

            etiqueta.setAttribute("font-weight", "bold");

            etiqueta.setAttribute("stroke", "#100d18");

            etiqueta.setAttribute("stroke-width", "5");

            etiqueta.setAttribute("paint-order", "stroke");

            etiqueta.textContent = relacion.cardinalidad;

            svg.appendChild(etiqueta);
        });
    },


    // ======================================
    // NORMALIZAR RELACIONES
    // ======================================

    normalizarRelacion(relacion) {

        let origen = relacion.origen;

        let destino = relacion.destino;

        let cardinalidad = relacion.cardinalidad;

        // N:1 es equivalente a 1:N
        // si se invierte el sentido.

        if (cardinalidad === "N:1") {

            [origen, destino] = [destino, origen];

            cardinalidad = "1:N";
        }

        return (

            `${origen.tabla}.${origen.campo}` +

            `|${cardinalidad}|` +

            `${destino.tabla}.${destino.campo}`
        );
    },


    // ======================================
    // VALIDAR RETO 3
    // ======================================

    comprobarReto3() {

        if (this.relacionesResueltas) return;

        if (this.relaciones.length !== 2) {

            Missions.mostrarFeedback(

                "Necesitas crear las dos relaciones " +

                "antes de comprobar el modelo.",

                "error"
            );

            return;
        }

        const esperadas = [

            "clientes.id_cliente|1:N|vehiculos.id_cliente",

            "vehiculos.id_vehiculo|1:N|reparaciones.id_vehiculo"
        ];

        const actuales = this.relaciones.map(

            relacion => this.normalizarRelacion(relacion)
        );

        const correctas = esperadas.filter(

            relacion => actuales.includes(relacion)
        ).length;

        if (correctas !== 2) {

            Missions.mostrarFeedback(

                `Tienes ${correctas} de 2 relaciones correctas. ` +

                "Revisa las claves primarias, las claves " +

                "foráneas y las cardinalidades.",

                "error"
            );

            return;
        }

        this.relacionesResueltas = true;

        this.limpiarSeleccionRelacion();

        Missions.contenido
            .querySelectorAll(".lucia-entidad-campo")
            .forEach(boton => {

                boton.disabled = true;
            });

        [

            "lucia-crear-relacion",

            "lucia-limpiar-seleccion",

            "lucia-validar-relaciones",

            "lucia-cardinalidad"

        ].forEach(id => {

            document.getElementById(id).disabled = true;
        });

        this.mostrarListaRelaciones();

        this.dibujarRelaciones();

        Missions.completarReto();
    }
});


// ==========================================
// ACTIVAR RETO 3
// ==========================================

Missions.registro.lucia.retos.find(

    reto => reto.id === 3

).render = () => LuciaGame.mostrarReto3();


// ==========================================
// LIBERAR OBSERVADOR AL CERRAR LA MISION
// ==========================================

Missions.dialogo.addEventListener("close", () => {

    LuciaGame.observadorRelaciones?.disconnect();
});


// ==========================================
// RETO 4 - CONSTRUYE EL SISTEMA
// ==========================================

Object.assign(LuciaGame, {

    mostrarReto4() {

        const completado = Missions.estaCompletado(
            "lucia",
            4
        );

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">

                RETO 04 · 100 XP

            </span>

            <h3>Construye el sistema</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Lucía">

                <div>

                    <strong>Lucía</strong>

                    <p>

                        Ya tenemos el diseño.

                        Ahora necesito que todo esto

                        funcione de verdad.

                        Construye la base de datos del

                        taller y comprueba que nadie

                        pueda introducir información

                        incorrecta.

                        ¡Estamos a un paso de conseguirlo!

                    </p>

                </div>

            </div>

            <p class="mision-descripcion">

                Utiliza CREATE TABLE para implementar

                las tres tablas que has diseñado.

                Cuando termines, pulsa VALIDAR RETO

                dentro de la terminal SQL.

            </p>

            <section class="lucia-requisitos">

                <h4>📋 MODELO DE REFERENCIA</h4>

                <div class="lucia-modelo-final">

                    ${this.esquema.map(tabla => `

                        <div class="lucia-modelo-tabla">

                            <header>

                                ${tabla.icono}

                                ${tabla.nombre}

                            </header>

                            ${tabla.campos.map(campo => `

                                <div class="lucia-modelo-fila">

                                    <code>

                                        ${campo.nombre}

                                    </code>

                                    <span>

                                        ${campo.tipo}

                                    </span>

                                    <small>

                                        ${campo.clave === "NINGUNA"
                                            ? ""
                                            : campo.clave}

                                    </small>

                                </div>

                            `).join("")}

                        </div>

                    `).join("")}

                </div>

                <div class="lucia-modelo-relaciones">

                    <p>

                        clientes.id_cliente

                        <strong>1 : N</strong>

                        vehiculos.id_cliente

                    </p>

                    <p>

                        vehiculos.id_vehiculo

                        <strong>1 : N</strong>

                        reparaciones.id_vehiculo

                    </p>

                </div>

            </section>

            <section class="lucia-requisitos">

                <h4>🛡️ REQUISITOS DE INTEGRIDAD</h4>

                <div class="lucia-requisito">

                    <strong>01 · Identificadores</strong>

                    <p>

                        Cada tabla debe tener su propia

                        clave primaria de tipo entero.

                    </p>

                </div>

                <div class="lucia-requisito">

                    <strong>02 · Campos obligatorios</strong>

                    <p>

                        Clientes: nombre.

                    </p>

                    <p>

                        Vehículos: matricula, marca,

                        modelo e id_cliente.

                    </p>

                    <p>

                        Reparaciones: id_vehiculo,

                        fecha y coste.

                    </p>

                </div>

                <div class="lucia-requisito">

                    <strong>03 · Matrículas únicas</strong>

                    <p>

                        No puede haber dos vehículos

                        con la misma matrícula.

                    </p>

                </div>

                <div class="lucia-requisito">

                    <strong>04 · Costes válidos</strong>

                    <p>

                        El coste de una reparación

                        debe ser mayor o igual que cero.

                    </p>

                </div>

                <div class="lucia-requisito">

                    <strong>05 · Relaciones</strong>

                    <p>

                        Cada vehículo debe estar asociado

                        a un cliente existente y cada

                        reparación a un vehículo existente.

                    </p>

                </div>

            </section>

            <div class="lucia-terminal-acceso">

                <span>💻</span>

                <div>

                    <h3>ESTACIÓN DE TRABAJO SQL</h3>

                    <p>

                        Motor SQLite disponible.

                        Construye y valida tu base de datos.

                    </p>

                    <button id="lucia-abrir-terminal"
                            class="mision-boton principal-mision">

                        ABRIR TERMINAL SQL →

                    </button>

                </div>

            </div>

            <div class="mision-controles">

                <button id="lucia-pista-final"
                        class="mision-boton">

                    💡 SOLICITAR PISTA

                </button>

            </div>

        `;

        document.getElementById("lucia-abrir-terminal")
            .addEventListener("click", async () => {

                await Terminal.abrirReto(

                    "lucia",

                    {
                        titulo: "LUCÍA · RETO 04",

                        validar: () =>
                            Validators.validarLucia(),

                        alCompletar: () => {

                            if (

                                Missions.misionActual?.id
                                    !== "lucia" ||

                                Missions.retoActual?.id
                                    !== 4

                            ) return;

                            Missions.completarReto();
                        }
                    }
                );
            });

        document.getElementById("lucia-pista-final")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "Empieza creando clientes, después " +

                    "vehiculos y finalmente reparaciones. " +

                    "Utiliza PRIMARY KEY, FOREIGN KEY, " +

                    "REFERENCES, NOT NULL, UNIQUE y CHECK. " +

                    "Puedes consultar las lecciones 2 a 5 " +

                    "de SQLpedia.",

                    "pista"
                );
            });

        if (completado) {

            Missions.completarReto();
        }
    }
});


// ==========================================
// ACTIVAR RETO 4
// ==========================================

Missions.registro.lucia.retos.find(

    reto => reto.id === 4

).render = () => LuciaGame.mostrarReto4();
