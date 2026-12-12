
// ==========================================
// VICTORIA ENTERPRISES
// DOMINA VICE CITY
// ==========================================

const VictoriaGame = {

    avatar: "assets/avatares/FOTO_PERFIL_VICTORIA.webp",

    resultados: {},

    retos: {},

    imagenesVehiculos: {

        "911 GT3":
            "assets/vehiculos/porsche.png",

        "Golf GTI":
            "assets/vehiculos/golf.png",

        "Aventador":
            "assets/vehiculos/lamborghini.png",

        "Mustang GT":
            "assets/vehiculos/mustang.png",

        "488 GTB":
            "assets/vehiculos/ferrari.png",

        "M3":
            "assets/vehiculos/bmw.png"
    },


    escapar(valor) {

        return String(valor ?? "")

            .replaceAll("&", "&amp;")

            .replaceAll("<", "&lt;")

            .replaceAll(">", "&gt;")

            .replaceAll('"', "&quot;")

            .replaceAll("'", "&#39;");
    },


    dinero(valor) {

        return "$" + Number(valor).toLocaleString(

            "es-ES",

            {
                maximumFractionDigits: 2
            }
        );
    },


    mostrarPendiente() {

        Missions.contenido.innerHTML = `

            <section class="victoria-portada">

                <div class="victoria-monograma">

                    VE

                </div>

                <span class="victoria-exclusivo">

                    VICE CITY · PRIVATE OFFICE

                </span>

                <h2>VICTORIA ENTERPRISES</h2>

                <p>

                    PRIVATE WEALTH & ASSET MANAGEMENT

                </p>

                <div class="victoria-linea"></div>

                <span>

                    El verdadero poder está en

                    controlar tu patrimonio.

                </span>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>

                    <strong>Victoria</strong>

                    <p>

                        Dante me ha hablado de ti.

                        Dicen que sabes manejar datos.

                        Espero que también sepas manejar

                        responsabilidades.

                        Bienvenido a mi empresa.

                    </p>

                </div>

            </div>

            <div class="victoria-aviso">

                Sistema de gestión patrimonial

                en preparación.

            </div>

        `;
    }
};


// ==========================================
// REGISTRO DE LA MISION
// ==========================================

Missions.registrar({

    id: "victoria",

    personaje: "Victoria",

    empresa: "VICTORIA ENTERPRISES",

    titulo: "Domina Vice City",

    subtitulo: "Misión 03 · Gestión e integridad de datos",

    avatar: VictoriaGame.avatar,

    color: "#c6a66b",

    dinero: 5000,

    xp: 800,

    siguiente: null,

    descripcion:

        "Gestiona el patrimonio de Victoria Enterprises " +

        "mediante instrucciones SQL de modificación de datos.",

    mensaje:

        "Crear y consultar información es importante. " +

        "Pero modificarla correctamente es lo que " +

        "distingue a un verdadero profesional.",

    mensajeFinal:

        "Has demostrado que puedes gestionar " +

        "un imperio. Vice City es tuya.",

    objetivos: [

        "Insertar nuevos registros mediante INSERT.",

        "Modificar información mediante UPDATE.",

        "Eliminar registros mediante DELETE.",

        "Mantener la integridad de los datos.",

        "Utilizar transacciones de forma segura."
    ],

    retos: [

        {

            id: 1,

            nombreCorto: "Colección",

            titulo: "Amplía tu colección",

            xp: 100,

            render: () => VictoriaGame.mostrarPendiente()
        },

        {

            id: 2,

            nombreCorto: "Personalizar",

            titulo: "Personaliza tu deportivo",

            xp: 100,

            render: () => VictoriaGame.mostrarPendiente()
        },

        {

            id: 3,

            nombreCorto: "Propiedades",

            titulo: "El imperio inmobiliario",

            xp: 150,

            render: () => VictoriaGame.mostrarPendiente()
        },

        {

            id: 4,

            nombreCorto: "Eliminar",

            titulo: "Limpia tu garaje",

            xp: 200,

            render: () => VictoriaGame.mostrarPendiente()
        },

        {

            id: 5,

            nombreCorto: "Transacciones",

            titulo: "Salva tu imperio",

            xp: 250,

            render: () => VictoriaGame.mostrarPendiente()
        }
    ]
});
// ==========================================
// VICTORIA - RETO 1
// AMPLIA TU COLECCION
// ==========================================

VictoriaGame.retos[1] = {

    titulo: "Amplía tu colección",

    xp: 100,

    solucion: `
        INSERT INTO garaje
            (id_jugador, id_vehiculo, color)
        VALUES
            (1, 5, 'Negro');
    `,

    requisitos: [

        {
            titulo: "Inserción de registros",

            patron: /\bINSERT\s+INTO\b/i,

            mensaje:
                "Utiliza INSERT INTO para añadir el vehículo."
        },

        {
            titulo: "Valores del nuevo registro",

            patron: /\bVALUES\b/i,

            mensaje:
                "Utiliza VALUES para indicar los datos."
        }
    ]
};
// ==========================================
// CONEXION CON LA TERMINAL SQL
// ==========================================

Object.assign(VictoriaGame, {

    async abrirModificacion(id) {

        await Database.restaurarVictoria();

        const reto = this.retos[id];

        if (Missions.estaCompletado("victoria", id)) {

            const estado = this.resultados[id];

            if (id === 1 && estado) {
                this.mostrarAdquisicion(estado);
            }

            if (id === 2 && estado) {
                this.mostrarPersonalizacion(estado);
            }

            if (id === 3 && estado) {
                this.mostrarPropiedad(estado);
            }
            if (id === 4 && estado) {
                this.mostrarRetirada(estado);
            }
            if (id === 5 && estado) {
                this.mostrarImperio(estado);
            }

            Missions.completarReto();

            return;
        }

        let codigoValidado = null;

        let entregando = false;

        await Terminal.abrirReto("victoria", {

            titulo: `VICTORIA · RETO 0${id}`,

            validar: async () => {

                const codigo = Terminal.editor.value;

                const resultado = id === 5

                    ? await this.validarReto5(codigo)

                    : id === 3

                        ? await this.validarReto3(codigo)

                        : await Validators.validarModificacion(
                            "victoria",
                            codigo,
                            reto
                        );

                codigoValidado = resultado.correcto
                    ? codigo
                    : null;

                return resultado;
            },

            alCompletar: async () => {

                if (entregando || !codigoValidado) return;

                if (
                    Missions.misionActual?.id !== "victoria" ||
                    Missions.retoActual?.id !== id
                ) return;

                if (Missions.estaCompletado("victoria", id)) {

                    Missions.completarReto();

                    return;
                }

                entregando = true;

                try {

                    const comprobacion = id === 5

                        ? await this.validarReto5(codigoValidado)

                        : id === 3

                            ? await this.validarReto3(codigoValidado)

                            : await Validators.validarModificacion(
                                "victoria",
                                codigoValidado,
                                reto
                            );

                    if (!comprobacion.correcto) {

                        throw new Error(
                            comprobacion.errores.join(" ")
                        );
                    }

                    const estado =
                        await Database.aplicarModificacionVictoria(
                            codigoValidado
                        );

                    this.resultados[id] = estado;

                    if (id === 1) {

                        this.mostrarAdquisicion(estado);
                    } else if (id === 2) {

                        this.mostrarPersonalizacion(estado);
                    } else if (id === 3) {

                        this.mostrarPropiedad(estado);
                    } else if (id === 4) {

                        this.mostrarRetirada(estado);
                    } else if (id === 5) {

                        this.mostrarImperio(estado);
                    }

                    Missions.completarReto();

                } catch (error) {

                    Missions.mostrarFeedback(
                        error.message,
                        "error"
                    );

                } finally {

                    entregando = false;
                }
            }
        });
    }
});


// ==========================================
// INTERFAZ - AMPLIA TU COLECCION
// ==========================================

Object.assign(VictoriaGame, {

    async mostrarReto1() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">
                RETO 01 · 100 XP
            </span>

            <h3>Amplía tu colección</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>

                    <strong>Victoria</strong>

                    <p>
                        Dante me ha hablado muy bien de ti.
                        Considera este Ferrari un regalo
                        de bienvenida. Solo tienes que
                        registrarlo correctamente en
                        nuestro sistema de gestión.
                        Y una cosa más: lo quiero en negro.
                    </p>

                </div>

            </div>

            <section class="ve-adquisicion">

                <header class="ve-cabecera">

                    <span>VE</span>

                    <div>
                        <strong>VICTORIA ENTERPRISES</strong>
                        <small>PRIVATE AUTOMOTIVE COLLECTION</small>
                    </div>

                </header>

                <div class="ve-presentacion">

                    <span class="ve-exclusivo">
                        EXCLUSIVE ACQUISITION · 001
                    </span>

                    <h2>Una nueva adquisición</h2>

                    <p>
                        Colección privada de vehículos
                        de alto rendimiento.
                    </p>

                </div>

                <div class="ve-vehiculo">

                    <div class="ve-vehiculo-foto">

                        <img
                            src="assets/vehiculos/ferrari.png"
                            alt="Ferrari 488 GTB amarillo de catálogo">

                        <span>CATÁLOGO PRIVADO</span>

                    </div>

                    <div class="ve-vehiculo-info">

                        <small>FERRARI</small>

                        <h2>488 GTB</h2>

                        <span class="ve-precio">
                            $185.000
                        </span>

                        <div class="ve-ficha">

                            <div>
                                <span>Referencia</span>
                                <strong>VEH-005</strong>
                            </div>

                            <div>
                                <span>Adquisición</span>
                                <strong>Cortesía de Victoria</strong>
                            </div>

                            <div>
                                <span>Coste para el jugador</span>
                                <strong>$0</strong>
                            </div>

                            <div>
                                <span>Color solicitado</span>
                                <strong>
                                    <i class="ve-color-negro"></i>
                                    Negro
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

                <div class="ve-pendiente"
                     id="ve-estado-adquisicion">

                    REGISTRO PENDIENTE DE VALIDACIÓN

                </div>

            </section>

            <section class="ve-panel">

                <span class="ve-exclusivo">
                    PRIVATE ASSET MANAGEMENT
                </span>

                <h3>Orden de adquisición</h3>

                <p>
                    Registra el vehículo en la tabla
                    <code>garaje</code> utilizando
                    los siguientes datos.
                </p>

                <div class="ve-orden">

                    <div>
                        <small>id_jugador</small>
                        <strong>1</strong>
                    </div>

                    <div>
                        <small>id_vehiculo</small>
                        <strong>5</strong>
                    </div>

                    <div>
                        <small>color</small>
                        <strong>Negro</strong>
                    </div>

                </div>

                <p>
                    El identificador del garaje se
                    generará automáticamente.
                    No modifiques los vehículos
                    que ya están registrados.
                </p>

                <button id="victoria-terminal-1"
                        class="ve-boton">

                    REGISTRAR ADQUISICIÓN →

                </button>

                <button id="victoria-pista-1"
                        class="ve-boton-secundario">

                    SOLICITAR PISTA

                </button>

            </section>

            <section id="victoria-resultado-1"
                     hidden>
            </section>

        `;

        document.getElementById("victoria-terminal-1")
            .addEventListener("click", () => {

                this.abrirModificacion(1);
            });

        document.getElementById("victoria-pista-1")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(
                    "INSERT INTO permite añadir registros. " +
                    "Indica primero la tabla, después las " +
                    "columnas y finalmente sus valores " +
                    "mediante VALUES. Recuerda que los " +
                    "textos deben escribirse entre comillas. " +
                    "Consulta la lección 11 de SQLpedia.",
                    "pista"
                );
            });

        if (this.resultados[1]) {

            this.mostrarAdquisicion(
                this.resultados[1]
            );
        }

        if (Missions.estaCompletado("victoria", 1)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // MOSTRAR ADQUISICION Y GARAJE
    // ======================================

    mostrarAdquisicion(estado) {

        const contenedor = document.getElementById(
            "victoria-resultado-1"
        );

        if (!contenedor) return;

        const garaje = estado.garaje
            .filter(registro => registro.id_jugador === 1)
            .map(registro => ({

                ...registro,

                ...estado.vehiculos.find(
                    v => v.id_vehiculo === registro.id_vehiculo
                )
            }));

        const indicador = document.getElementById(
            "ve-estado-adquisicion"
        );

        indicador.textContent =
            "✓ ADQUISICIÓN REGISTRADA CORRECTAMENTE";

        indicador.classList.add("verificado");

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <article class="ve-certificado">

                <span class="ve-exclusivo">
                    VICTORIA ENTERPRISES
                </span>

                <div class="ve-sello">
                    ✓
                </div>

                <h2>Certificado de adquisición</h2>

                <p>
                    Se certifica la incorporación del
                    Ferrari 488 GTB a la colección
                    privada del jugador.
                </p>

                <div class="ve-certificado-datos">

                    <div>
                        <small>VEHÍCULO</small>
                        <strong>Ferrari 488 GTB</strong>
                    </div>

                    <div>
                        <small>COLOR REGISTRADO</small>
                        <strong>Negro</strong>
                    </div>

                    <div>
                        <small>ESTADO</small>
                        <strong>Adquisición completada</strong>
                    </div>

                </div>

                <div class="ve-firma">
                    Victoria
                </div>

                <small>
                    VICTORIA ENTERPRISES · PRIVATE OFFICE
                </small>

            </article>

            <section class="ve-garaje">

                <span class="ve-exclusivo">
                    PRIVATE COLLECTION
                </span>

                <h2>Tu colección de vehículos</h2>

                <p>
                    ${garaje.length} vehículos registrados
                    en la base de datos de la misión.
                </p>

                <div class="ve-garaje-grid">

                    ${garaje.map(coche => `

                        <article class="ve-garaje-coche">

                            <img
                                src="${this.escapar(
                                    this.imagenesVehiculos[coche.modelo]
                                )}"
                                alt="${this.escapar(coche.modelo)}">

                            <div>

                                <small>
                                    ${this.escapar(coche.marca)}
                                </small>

                                <h3>
                                    ${this.escapar(coche.modelo)}
                                </h3>

                                <span>
                                    Color registrado:
                                    ${this.escapar(coche.color)}
                                </span>

                                <strong>
                                    ${this.dinero(coche.precio)}
                                </strong>

                            </div>

                        </article>

                    `).join("")}

                </div>

                <small>
                    Las imágenes corresponden al catálogo.
                    El color registrado se obtiene de SQLite.
                </small>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>

                    <strong>Victoria</strong>

                    <p>
                        Perfecto. Ya tienes un Ferrari
                        en tu colección.
                        Ahora vamos a comprobar si también
                        sabes personalizar tus vehículos
                        sin modificar los demás.
                    </p>

                </div>

            </div>

        `;
    }
});


// ACTIVAR RETO 1

Missions.registro.victoria.retos.find(
    reto => reto.id === 1
).render = () => VictoriaGame.mostrarReto1();

// ==========================================
// VICTORIA - RETO 2
// PERSONALIZA TU DEPORTIVO
// ==========================================

VictoriaGame.retos[2] = {

    titulo: "Personaliza tu deportivo",

    xp: 100,

    solucion: `
        UPDATE garaje
        SET color = 'Morado'
        WHERE id_garaje = 1;
    `,

    requisitos: [

        {
            titulo: "Modificación de registros",
            patron: /\bUPDATE\b/i,
            mensaje:
                "Utiliza UPDATE para modificar el registro."
        },

        {
            titulo: "Asignación del nuevo valor",
            patron: /\bSET\b/i,
            mensaje:
                "Utiliza SET para modificar el color."
        },

        {
            titulo: "Selección del vehículo",
            patron: /\bWHERE\b/i,
            mensaje:
                "Utiliza WHERE para modificar únicamente el Porsche."
        }
    ]
};


// ==========================================
// VICTORIA CUSTOMS - AUTOMOTIVE STUDIO
// ==========================================

Object.assign(VictoriaGame, {

    mostrarReto2() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">
                RETO 02 · 100 XP
            </span>

            <h3>Personaliza tu deportivo</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>

                    <p>
                        Un vehículo exclusivo necesita
                        una personalidad propia.
                        Quiero cambiar el color de tu Porsche
                        911 GT3 a morado.
                        Asegúrate de no modificar ningún
                        otro vehículo de tu colección.
                    </p>
                </div>

            </div>

            <section class="customs-estudio">

                <header class="customs-header">

                    <div class="customs-logo">VC</div>

                    <div>
                        <strong>VICTORIA CUSTOMS</strong>
                        <small>
                            EXCLUSIVE AUTOMOTIVE STUDIO
                        </small>
                    </div>

                    <span class="customs-privado">
                        PRIVATE ACCESS
                    </span>

                </header>

                <div class="customs-titulo">

                    <span>PROJECT 002</span>

                    <h2>MAKE IT<br>YOUR OWN.</h2>

                    <p>
                        Personalización exclusiva
                        de vehículos deportivos.
                    </p>

                </div>

                <div class="customs-vehiculo">

                    <img
                        src="assets/vehiculos/porsche.png"
                        alt="Porsche 911 GT3 rosa">

                    <div class="customs-vehiculo-etiqueta">
                        VEHÍCULO ORIGINAL
                    </div>

                    <div class="customs-vehiculo-nombre">

                        <small>PORSCHE</small>

                        <h2>911 GT3</h2>

                    </div>

                </div>

                <div class="customs-especificaciones">

                    <div>
                        <small>MODELO</small>
                        <strong>911 GT3</strong>
                    </div>

                    <div>
                        <small>VALOR</small>
                        <strong>$95.000</strong>
                    </div>

                    <div>
                        <small>ID GARAJE</small>
                        <strong>001</strong>
                    </div>

                    <div>
                        <small>PROPIETARIO</small>
                        <strong>Jugador 01</strong>
                    </div>

                </div>

                <section class="customs-pinturas">

                    <span class="customs-etiqueta">
                        EXCLUSIVE PAINT COLLECTION
                    </span>

                    <h3>Catálogo de acabados</h3>

                    <p>
                        Muestras de referencia.
                        Victoria ha seleccionado el acabado morado.
                    </p>

                    <div class="customs-colores">

                        <article>

                            <div
                                class="customs-muestra"
                                style="--pintura:#ff329d">
                            </div>

                            <strong>Rosa</strong>
                            <small>Original</small>

                        </article>

                        <article>

                            <div
                                class="customs-muestra"
                                style="--pintura:#151515">
                            </div>

                            <strong>Negro</strong>
                            <small>Obsidian Black</small>

                        </article>

                        <article class="customs-seleccionado">

                            <div
                                class="customs-muestra"
                                style="--pintura:#9333ea">
                            </div>

                            <strong>Morado</strong>
                            <small>✓ Solicitado</small>

                        </article>

                        <article>

                            <div
                                class="customs-muestra"
                                style="--pintura:#2563eb">
                            </div>

                            <strong>Azul</strong>
                            <small>Ocean Blue</small>

                        </article>

                        <article>

                            <div
                                class="customs-muestra"
                                style="--pintura:#e5e7eb">
                            </div>

                            <strong>Blanco</strong>
                            <small>Pearl White</small>

                        </article>

                    </div>

                </section>

                <div class="customs-estado"
                     id="customs-estado">

                    ORDEN DE PERSONALIZACIÓN PENDIENTE

                </div>

            </section>

            <section class="customs-orden">

                <span class="customs-etiqueta">
                    WORK ORDER · VC-002
                </span>

                <h3>Orden de trabajo</h3>

                <p>
                    Modifica exclusivamente el color
                    del Porsche registrado en la tabla
                    <code>garaje</code>.
                </p>

                <div class="customs-cambio">

                    <div>

                        <small>COLOR ACTUAL</small>

                        <div
                            class="customs-circulo"
                            style="--pintura:#ff329d">
                        </div>

                        <strong>Rosa</strong>

                    </div>

                    <span class="customs-flecha">→</span>

                    <div>

                        <small>NUEVO COLOR</small>

                        <div
                            class="customs-circulo"
                            style="--pintura:#9333ea">
                        </div>

                        <strong>Morado</strong>

                    </div>

                </div>

                <div class="customs-datos">

                    <div>
                        <span>Tabla</span>
                        <code>garaje</code>
                    </div>

                    <div>
                        <span>Campo a modificar</span>
                        <code>color</code>
                    </div>

                    <div>
                        <span>Identificador del registro</span>
                        <code>id_garaje = 1</code>
                    </div>

                </div>

                <div class="customs-advertencia">

                    <strong>⚠ CONTROL DE SEGURIDAD</strong>

                    <p>
                        Una instrucción UPDATE sin WHERE
                        puede modificar todos los registros
                        de una tabla.
                        Selecciona únicamente el vehículo
                        indicado en la orden de trabajo.
                    </p>

                </div>

                <button id="victoria-terminal-2"
                        class="customs-boton">

                    EJECUTAR PERSONALIZACIÓN →

                </button>

                <button id="victoria-pista-2"
                        class="customs-boton-secundario">

                    SOLICITAR PISTA

                </button>

            </section>

            <section id="victoria-resultado-2" hidden>
            </section>

        `;

        document.getElementById("victoria-terminal-2")
            .addEventListener("click", () => {

                this.abrirModificacion(2);
            });

        document.getElementById("victoria-pista-2")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(

                    "UPDATE indica la tabla que quieres modificar. " +
                    "SET establece el nuevo valor del campo. " +
                    "WHERE permite seleccionar únicamente " +
                    "el registro correspondiente al Porsche. " +
                    "Consulta la lección 12 de SQLpedia.",

                    "pista"
                );
            });

        if (this.resultados[2]) {

            this.mostrarPersonalizacion(
                this.resultados[2]
            );
        }

        if (Missions.estaCompletado("victoria", 2)) {

            Missions.completarReto();
        }
    },


    // ======================================
    // RESULTADO DE LA PERSONALIZACION
    // ======================================

    mostrarPersonalizacion(estado) {

        const contenedor = document.getElementById(
            "victoria-resultado-2"
        );

        if (!contenedor) return;

        const registro = estado.garaje.find(
            fila => fila.id_garaje === 1
        );

        if (!registro) return;

        const vehiculo = estado.vehiculos.find(
            fila => fila.id_vehiculo === registro.id_vehiculo
        );

        if (!vehiculo) return;

        const garaje = estado.garaje
            .filter(fila => fila.id_jugador === 1)
            .map(fila => ({

                ...fila,

                ...estado.vehiculos.find(
                    v => v.id_vehiculo === fila.id_vehiculo
                )
            }));

        const colores = {

            Rosa: "#ff329d",
            Morado: "#9333ea",
            Negro: "#151515",
            Rojo: "#ef4444",
            Azul: "#2563eb",
            Amarillo: "#facc15",
            Gris: "#94a3b8",
            Blanco: "#e5e7eb",
            Verde: "#22c55e"
        };

        const colorNuevo =
            colores[registro.color] || "#94a3b8";

        const indicador = document.getElementById(
            "customs-estado"
        );

        if (indicador) {

            indicador.textContent =
                "✓ PERSONALIZACIÓN COMPLETADA";

            indicador.classList.add("completado");
        }

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <section class="customs-resultado">

                <span class="customs-etiqueta">
                    PROJECT COMPLETED
                </span>

                <h2>PERSONALIZACIÓN EXITOSA</h2>

                <p>
                    ${this.escapar(vehiculo.marca)}
                    ${this.escapar(vehiculo.modelo)}
                </p>

                <div class="customs-comparador">

                    <article>

                        <div class="customs-comparador-titulo">
                            ANTES
                        </div>

                        <img
                            src="assets/vehiculos/porsche.png"
                            alt="Porsche original de catálogo">

                        <div class="customs-comparador-info">

                            <span
                                class="customs-punto-color"
                                style="background:#ff329d">
                            </span>

                            <strong>Rosa</strong>

                        </div>

                    </article>

                    <article class="customs-nuevo">

                        <div class="customs-comparador-titulo">
                            DESPUÉS · REGISTRO SQL
                        </div>

                        <div
                            class="customs-acabado-final"
                            style="--pintura:${colorNuevo}">

                            <span>NEW FINISH</span>

                            <strong>
                                ${this.escapar(registro.color)}
                            </strong>

                        </div>

                        <div class="customs-comparador-info">

                            <span
                                class="customs-punto-color"
                                style="background:${colorNuevo}">
                            </span>

                            <strong>
                                ${this.escapar(registro.color)}
                            </strong>

                        </div>

                    </article>

                </div>

                <div class="customs-verificacion">

                    <span>✓</span>

                    <div>

                        <strong>
                            Modificación verificada
                        </strong>

                        <p>
                            El color del Porsche ha sido
                            actualizado correctamente
                            sin alterar los demás registros.
                        </p>

                    </div>

                </div>

            </section>

            <section class="customs-registros">

                <span class="customs-etiqueta">
                    DATABASE VERIFICATION
                </span>

                <h3>Estado actual del garaje</h3>

                <div class="customs-tabla-scroll">

                    <table class="customs-tabla">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Vehículo</th>
                                <th>Color</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${garaje.map(coche => `

                                <tr class="${
                                    coche.id_garaje === 1
                                        ? "customs-modificado"
                                        : ""
                                }">

                                    <td>
                                        ${coche.id_garaje}
                                    </td>

                                    <td>
                                        ${this.escapar(coche.marca)}
                                        ${this.escapar(coche.modelo)}
                                    </td>

                                    <td>

                                        <span
                                            class="customs-punto-color"
                                            style="background:${
                                                colores[coche.color]
                                                || "#94a3b8"
                                            }">
                                        </span>

                                        ${this.escapar(coche.color)}

                                    </td>

                                    <td>
                                        ${
                                            coche.id_garaje === 1
                                                ? "✓ Modificado"
                                                : "Sin cambios"
                                        }
                                    </td>

                                </tr>

                            `).join("")}

                        </tbody>

                    </table>

                </div>

                <p>
                    Los registros mostrados proceden
                    de la base de datos SQLite.
                </p>

            </section>

            <section class="customs-aprendizaje">

                <h3>Control total de tus datos</h3>

                <div>

                    <article>
                        <code>UPDATE</code>
                        <p>Selecciona la tabla.</p>
                    </article>

                    <article>
                        <code>SET</code>
                        <p>Establece el nuevo valor.</p>
                    </article>

                    <article>
                        <code>WHERE</code>
                        <p>Limita los registros afectados.</p>
                    </article>

                </div>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>

                    <strong>Victoria</strong>

                    <p>
                        Mucho mejor. Ahora sí tienes
                        un deportivo a tu altura.
                        Pero los coches son solo el principio.
                        Es hora de invertir en algo más grande:
                        el mercado inmobiliario de Vice City.
                    </p>

                </div>

            </div>

        `;
    }
});


// ==========================================
// ACTIVAR RETO 2
// ==========================================

Missions.registro.victoria.retos.find(
    reto => reto.id === 2
).render = () => VictoriaGame.mostrarReto2();


// ==========================================
// VICTORIA - RETO 3
// EL IMPERIO INMOBILIARIO
// ==========================================

VictoriaGame.retos[3] = {

    titulo: "El imperio inmobiliario",

    xp: 150,

    solucion: `
        INSERT INTO propiedades
            (id_propiedad, id_jugador, nombre, precio, estado)
        VALUES
            (1, 1, 'Ocean View Apartment', 150000, 'En propiedad');

        UPDATE propiedades
        SET estado = 'En alquiler'
        WHERE id_propiedad = 1
        AND id_jugador = 1;
    `,

    requisitos: [

        {
            titulo: "Registro de la propiedad",
            patron: /\bINSERT\s+INTO\b/i,
            mensaje:
                "Registra primero la propiedad mediante INSERT."
        },

        {
            titulo: "Actualización del estado",
            patron: /\bUPDATE\b/i,
            mensaje:
                "Modifica el estado mediante UPDATE."
        },

        {
            titulo: "Asignación del nuevo estado",
            patron: /\bSET\b/i,
            mensaje:
                "Utiliza SET para cambiar el estado."
        },

        {
            titulo: "Selección de la propiedad",
            patron: /\bWHERE\b/i,
            mensaje:
                "Utiliza WHERE para seleccionar la propiedad."
        }
    ]
};

VictoriaGame.validarReto3 = async function(codigo) {

    const resultado =
        await Validators.validarModificacion(
            "victoria",
            codigo,
            this.retos[3]
        );

    if (!resultado.correcto) return resultado;

    let copia = null;
    let insercionCorrecta = false;
    let actualizacionCorrecta = false;

    try {

        copia = await Database.copiarBase("victoria");

        for (const sentencia of copia.iterateStatements(codigo)) {

            const sql = sentencia.getSQL();

            while (sentencia.step()) {}

            const propiedad = Database.convertirResultados(
                copia.exec(`
                    SELECT *
                    FROM propiedades
                    WHERE id_propiedad = 1
                    AND id_jugador = 1;
                `)
            )[0];

            if (
                /^\s*INSERT\b/i.test(sql) &&
                propiedad?.nombre === "Ocean View Apartment" &&
                propiedad?.precio === 150000 &&
                propiedad?.estado === "En propiedad"
            ) {
                insercionCorrecta = true;
            }

            if (
                insercionCorrecta &&
                /^\s*UPDATE\b/i.test(sql) &&
                propiedad?.estado === "En alquiler"
            ) {
                actualizacionCorrecta = true;
            }
        }

        if (!insercionCorrecta || !actualizacionCorrecta) {

            resultado.correcto = false;

            resultado.errores.push(
                "Primero debes registrar la propiedad con " +
                "el estado 'En propiedad' y después " +
                "actualizarla a 'En alquiler'."
            );
        }

        return resultado;

    } catch (error) {

        return {
            correcto: false,
            errores: [error.message],
            comprobaciones: [],
            resultados: []
        };

    } finally {

        if (copia) copia.close();
    }
};


// ==========================================
// VICTORIA REAL ESTATE
// ==========================================

Object.assign(VictoriaGame, {

    mostrarReto3() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">
                RETO 03 · 150 XP
            </span>

            <h3>El imperio inmobiliario</h3>

            <div class="mision-dialogo">
                <img src="${this.avatar}" alt="Victoria">
                <div>
                    <strong>Victoria</strong>
                    <p>
                        Los coches son un capricho.
                        Las propiedades son una inversión.
                        Voy a cederte un apartamento en Vice City.
                        Regístralo a tu nombre y ponlo en alquiler.
                        Quiero que empieces a construir
                        tu propio patrimonio inmobiliario.
                    </p>
                </div>
            </div>

            <section class="realestate-web">

                <header class="realestate-header">
                    <div class="realestate-logo">V.</div>
                    <div>
                        <strong>VICTORIA REAL ESTATE</strong>
                        <small>EXCEPTIONAL HOMES. EXCEPTIONAL LIVING.</small>
                    </div>
                    <span>PRIVATE CLIENT</span>
                </header>

                <div class="realestate-hero">

                    <img
                        src="assets/escenarios/02_apartamento_inicial.webp"
                        alt="Imagen ilustrativa de Ocean View Apartment">

                    <div class="realestate-hero-texto">
                        <span>VICE CITY · EXCLUSIVE LISTING</span>
                        <h2>Ocean View<br>Apartment</h2>
                        <p>Tu próxima inversión empieza aquí.</p>
                    </div>

                    <div class="realestate-referencia">
                        REF. VE-001
                    </div>

                </div>

                <div class="realestate-ficha">

                    <div class="realestate-precio">
                        <small>VALOR DE LA PROPIEDAD</small>
                        <strong>$150.000</strong>
                    </div>

                    <span id="realestate-estado"
                          class="realestate-estado">
                        PENDIENTE DE REGISTRO
                    </span>

                </div>

                <div class="realestate-caracteristicas">

                    <article>
                        <span>🏙️</span>
                        <strong>Vice City</strong>
                        <small>Ubicación</small>
                    </article>

                    <article>
                        <span>🏠</span>
                        <strong>Apartamento</strong>
                        <small>Tipo de inmueble</small>
                    </article>

                    <article>
                        <span>🔑</span>
                        <strong>Cesión privada</strong>
                        <small>Adquisición</small>
                    </article>

                    <article>
                        <span>📋</span>
                        <strong>Alquiler</strong>
                        <small>Destino previsto</small>
                    </article>

                </div>

                <div class="realestate-descripcion">
                    <h3>Una oportunidad exclusiva</h3>
                    <p>
                        Ocean View Apartment representa
                        el primer paso hacia la creación
                        de tu patrimonio inmobiliario.
                        Registra la propiedad y prepara
                        su incorporación al mercado
                        de alquiler de Vice City.
                    </p>
                </div>

            </section>

            <section class="realestate-operaciones">

                <span class="realestate-etiqueta">
                    PROPERTY MANAGEMENT SYSTEM
                </span>

                <h3>Gestiona tu nueva propiedad</h3>

                <article class="realestate-paso">

                    <div class="realestate-numero">01</div>

                    <div>
                        <small>ADQUISICIÓN</small>
                        <h3>Registrar la propiedad</h3>
                        <p>
                            Añade un nuevo registro
                            a la tabla propiedades.
                        </p>

                        <div class="realestate-datos">

                            <div>
                                <code>id_propiedad</code>
                                <strong>1</strong>
                            </div>

                            <div>
                                <code>id_jugador</code>
                                <strong>1</strong>
                            </div>

                            <div>
                                <code>nombre</code>
                                <strong>Ocean View Apartment</strong>
                            </div>

                            <div>
                                <code>precio</code>
                                <strong>150000</strong>
                            </div>

                            <div>
                                <code>estado</code>
                                <strong>En propiedad</strong>
                            </div>

                        </div>
                    </div>

                </article>

                <article class="realestate-paso">

                    <div class="realestate-numero">02</div>

                    <div>
                        <small>GESTIÓN DEL ALQUILER</small>
                        <h3>Actualizar su disponibilidad</h3>

                        <p>
                            Modifica el estado de la propiedad
                            que acabas de registrar.
                        </p>

                        <div class="realestate-transicion">
                            <span>En propiedad</span>
                            <strong>→</strong>
                            <span>En alquiler</span>
                        </div>

                        <p>
                            Identifica la propiedad mediante
                            id_propiedad = 1 e id_jugador = 1.
                            No modifiques las propiedades
                            de otros jugadores.
                        </p>

                    </div>

                </article>

                <div class="realestate-nota">
                    <strong>Dos instrucciones, un objetivo.</strong>
                    <p>
                        Escribe ambas instrucciones en la terminal,
                        separadas por punto y coma.
                        Primero registra la propiedad y después
                        actualiza su estado.
                    </p>
                </div>

                <button id="victoria-terminal-3"
                        class="realestate-boton">
                    GESTIONAR PROPIEDAD →
                </button>

                <button id="victoria-pista-3"
                        class="realestate-boton-secundario">
                    SOLICITAR PISTA
                </button>

            </section>

            <section id="victoria-resultado-3" hidden>
            </section>
        `;

        document.getElementById("victoria-terminal-3")
            .addEventListener("click", () => {
                this.abrirModificacion(3);
            });

        document.getElementById("victoria-pista-3")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(
                    "Primero utiliza INSERT INTO con VALUES " +
                    "para registrar la propiedad. Después " +
                    "utiliza UPDATE, SET y WHERE para cambiar " +
                    "su estado a 'En alquiler'. Separa las " +
                    "instrucciones mediante punto y coma. " +
                    "Consulta las lecciones 11 y 12 de SQLpedia.",
                    "pista"
                );
            });

        if (this.resultados[3]) {
            this.mostrarPropiedad(this.resultados[3]);
        }

        if (Missions.estaCompletado("victoria", 3)) {
            Missions.completarReto();
        }
    },


    // ======================================
    // CONTRATO Y CARTERA INMOBILIARIA
    // ======================================

    mostrarPropiedad(estado) {

        const contenedor = document.getElementById(
            "victoria-resultado-3"
        );

        if (!contenedor) return;

        const propiedad = estado.propiedades.find(
            fila =>
                fila.id_propiedad === 1 &&
                fila.id_jugador === 1
        );

        if (!propiedad) return;

        const propiedades = estado.propiedades.filter(
            fila => fila.id_jugador === 1
        );

        const patrimonio = propiedades.reduce(
            (total, fila) => total + Number(fila.precio),
            0
        );

        const indicador = document.getElementById(
            "realestate-estado"
        );

        if (indicador) {
            indicador.textContent =
                propiedad.estado.toUpperCase();

            indicador.classList.add("disponible");
        }

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <article class="realestate-contrato">

                <span class="realestate-etiqueta">
                    VICTORIA REAL ESTATE
                </span>

                <div class="realestate-sello">✓</div>

                <h2>Certificado de titularidad</h2>

                <small>
                    DOCUMENTO FICTICIO · VE-001
                </small>

                <p>
                    Victoria Enterprises certifica
                    el registro de la siguiente propiedad
                    en el sistema de gestión patrimonial.
                </p>

                <div class="realestate-contrato-datos">

                    <div>
                        <span>Inmueble</span>
                        <strong>
                            ${this.escapar(propiedad.nombre)}
                        </strong>
                    </div>

                    <div>
                        <span>Identificador</span>
                        <strong>
                            ${propiedad.id_propiedad}
                        </strong>
                    </div>

                    <div>
                        <span>Titular</span>
                        <strong>
                            Jugador ${propiedad.id_jugador}
                        </strong>
                    </div>

                    <div>
                        <span>Valor registrado</span>
                        <strong>
                            ${this.dinero(propiedad.precio)}
                        </strong>
                    </div>

                    <div>
                        <span>Estado actual</span>
                        <strong>
                            ${this.escapar(propiedad.estado)}
                        </strong>
                    </div>

                </div>

                <div class="realestate-firma">
                    Victoria
                </div>

                <small>
                    REGISTRO VERIFICADO MEDIANTE SQLITE
                </small>

            </article>

            <section class="realestate-cartera">

                <span class="realestate-etiqueta">
                    PRIVATE PROPERTY PORTFOLIO
                </span>

                <h2>Tu cartera inmobiliaria</h2>

                <div class="realestate-kpis">

                    <article>
                        <small>PROPIEDADES</small>
                        <strong>${propiedades.length}</strong>
                    </article>

                    <article>
                        <small>VALOR PATRIMONIAL</small>
                        <strong>
                            ${this.dinero(patrimonio)}
                        </strong>
                    </article>

                    <article>
                        <small>EN ALQUILER</small>
                        <strong>
                            ${propiedades.filter(
                                p => p.estado === "En alquiler"
                            ).length}
                        </strong>
                    </article>

                </div>

                <div class="realestate-listado">

                    ${propiedades.map(p => `

                        <article>

                            <img
                                src="assets/escenarios/02_apartamento_inicial.webp"
                                alt="Imagen ilustrativa del apartamento">

                            <div>

                                <small>VICE CITY</small>

                                <h3>
                                    ${this.escapar(p.nombre)}
                                </h3>

                                <strong>
                                    ${this.dinero(p.precio)}
                                </strong>

                                <span class="realestate-alquiler">
                                    ${this.escapar(p.estado)}
                                </span>

                            </div>

                        </article>

                    `).join("")}

                </div>

                <p>
                    El valor patrimonial no representa
                    dinero disponible ni ingresos por alquiler.
                </p>

            </section>

            <section class="realestate-verificacion">

                <h3>Operaciones completadas</h3>

                <article>
                    <span>✓</span>
                    <div>
                        <strong>INSERT</strong>
                        <p>Propiedad registrada correctamente.</p>
                    </div>
                </article>

                <article>
                    <span>✓</span>
                    <div>
                        <strong>UPDATE</strong>
                        <p>Estado actualizado a En alquiler.</p>
                    </div>
                </article>

                <article>
                    <span>✓</span>
                    <div>
                        <strong>Integridad de los datos</strong>
                        <p>
                            Las propiedades de los demás
                            jugadores permanecen intactas.
                        </p>
                    </div>
                </article>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>
                    <p>
                        Excelente. Ya tienes tu primera
                        inversión inmobiliaria.
                        Pero gestionar un patrimonio también
                        implica saber desprenderse de aquello
                        que ya no necesitas.
                        Volvamos al garaje.
                    </p>
                </div>

            </div>
        `;
    }
});


// ACTIVAR RETO 3

Missions.registro.victoria.retos.find(
    reto => reto.id === 3
).render = () => VictoriaGame.mostrarReto3();

// ==========================================
// VICTORIA - RETO 4
// LIMPIA TU GARAJE
// ==========================================

VictoriaGame.retos[4] = {
    titulo: "Limpia tu garaje",
    xp: 200,

    solucion: `
        DELETE FROM garaje
        WHERE id_garaje = 2;
    `,

    requisitos: [
        {
            titulo: "Eliminación de registros",
            patron: /\bDELETE\s+FROM\b/i,
            mensaje:
                "Utiliza DELETE FROM para eliminar el registro."
        },
        {
            titulo: "Selección del vehículo",
            patron: /\bWHERE\b/i,
            mensaje:
                "Utiliza WHERE para eliminar únicamente el vehículo solicitado."
        }
    ]
};


// ==========================================
// VICTORIA MOTORS - ASSET MANAGEMENT
// ==========================================

Object.assign(VictoriaGame, {

    obtenerColeccion(estado) {
        return estado.garaje
            .filter(fila => fila.id_jugador === 1)
            .map(fila => ({
                ...fila,
                ...estado.vehiculos.find(
                    v => v.id_vehiculo === fila.id_vehiculo
                )
            }));
    },

    tarjetaRetirada(coche, marcarObjetivo = true) {

        const objetivo =
            marcarObjetivo && coche.id_garaje === 2;

        return `
            <article class="asset-coche ${
                objetivo ? "asset-objetivo" : ""
            }">

                <div class="asset-foto">

                    <img
                        src="${this.escapar(
                            this.imagenesVehiculos[coche.modelo]
                        )}"
                        alt="${this.escapar(coche.modelo)}">

                    <span class="asset-id">
                        ID ${coche.id_garaje}
                    </span>

                    ${objetivo ? `
                        <span class="asset-marca-retirada">
                            RETIRADA SOLICITADA
                        </span>
                    ` : ""}

                </div>

                <div class="asset-coche-info">

                    <small>
                        ${this.escapar(coche.marca)}
                    </small>

                    <h3>
                        ${this.escapar(coche.modelo)}
                    </h3>

                    <strong>
                        ${this.dinero(coche.precio)}
                    </strong>

                    <p>
                        Color registrado:
                        ${this.escapar(coche.color)}
                    </p>

                    <div class="asset-coche-estado">
                        ${
                            objetivo
                                ? "PENDIENTE DE RETIRADA"
                                : "ACTIVO EN COLECCIÓN"
                        }
                    </div>

                </div>

            </article>
        `;
    },


    async mostrarReto4() {

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">
                RETO 04 · 200 XP
            </span>

            <h3>Limpia tu garaje</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>

                    <p>
                        Un imperio necesita una colección
                        bien organizada. Ya no necesitamos
                        el Volkswagen Golf GTI.
                        Retíralo de nuestro garaje,
                        pero no toques los demás vehículos.
                        Un error podría costarnos toda
                        la colección.
                    </p>
                </div>

            </div>

            <section class="asset-panel">

                <header class="asset-header">

                    <div class="asset-logo">VM</div>

                    <div>
                        <strong>VICTORIA MOTORS</strong>
                        <small>
                            PRIVATE ASSET MANAGEMENT
                        </small>
                    </div>

                    <span class="asset-online">
                        ● SYSTEM ONLINE
                    </span>

                </header>

                <div class="asset-hero">

                    <span class="asset-etiqueta">
                        VEHICLE MANAGEMENT · 004
                    </span>

                    <h2>KEEP ONLY<br>WHAT MATTERS.</h2>

                    <p>
                        Sistema privado de gestión
                        de activos automovilísticos.
                    </p>

                </div>

                <div class="asset-contenido">

                    <div class="asset-resumen">

                        <div>
                            <small>VEHÍCULOS ACTIVOS</small>
                            <strong id="asset-total">—</strong>
                        </div>

                        <div>
                            <small>VALOR DE LA COLECCIÓN</small>
                            <strong id="asset-valor">—</strong>
                        </div>

                        <div>
                            <small>RETIRADAS SOLICITADAS</small>
                            <strong id="asset-pendientes">1</strong>
                        </div>

                    </div>

                    <h3>Tu colección privada</h3>

                    <div id="asset-coleccion"
                         class="asset-grid">
                        Cargando registros de SQLite...
                    </div>

                    <p class="asset-nota">
                        Las imágenes pertenecen al catálogo.
                        Los colores registrados se recuperan
                        de la base de datos.
                    </p>

                </div>

            </section>

            <section class="asset-panel asset-contenido">

                <span class="asset-etiqueta">
                    REMOVAL ORDER · VM-004
                </span>

                <h3>Orden de retirada</h3>

                <div class="asset-orden">

                    <img
                        src="assets/vehiculos/golf.png"
                        alt="Volkswagen Golf GTI rojo">

                    <div>

                        <small>VOLKSWAGEN</small>
                        <h2>Golf GTI</h2>

                        <div class="asset-datos">
                            <span>Tabla</span>
                            <code>garaje</code>
                        </div>

                        <div class="asset-datos">
                            <span>ID garaje</span>
                            <code>2</code>
                        </div>

                        <div class="asset-datos">
                            <span>ID jugador</span>
                            <code>1</code>
                        </div>

                        <div class="asset-datos">
                            <span>Operación</span>
                            <code>DELETE</code>
                        </div>

                    </div>

                </div>

                <p>
                    Elimina únicamente el registro del Golf
                    de la tabla garaje. El vehículo debe
                    seguir existiendo en la tabla vehiculos.
                </p>

                <button id="victoria-terminal-4"
                        class="asset-boton">
                    EJECUTAR RETIRADA →
                </button>

                <button id="victoria-pista-4"
                        class="asset-boton-secundario">
                    SOLICITAR PISTA
                </button>

            </section>

            <section class="asset-seguridad">

                <span class="asset-etiqueta">
                    SQL SECURITY LAB
                </span>

                <h3>⚠ ¿Y si olvidas WHERE?</h3>

                <p>
                    DELETE sin WHERE elimina todos los
                    registros de la tabla. Comprueba sus
                    consecuencias en una copia temporal
                    de la base de datos.
                </p>

                <code class="asset-codigo">
                    DELETE FROM garaje;
                </code>

                <button id="asset-simular"
                        class="asset-boton">
                    PROBAR ELIMINACIÓN MASIVA
                </button>

                <div id="asset-simulacion" hidden></div>

            </section>

            <section id="victoria-resultado-4" hidden>
            </section>

        `;

        document.getElementById("victoria-terminal-4")
            .addEventListener("click", () => {
                this.abrirModificacion(4);
            });

        document.getElementById("victoria-pista-4")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(
                    "DELETE FROM indica la tabla de la que " +
                    "quieres eliminar registros. WHERE permite " +
                    "seleccionar únicamente el registro " +
                    "cuyo id_garaje es 2. Consulta la " +
                    "lección 13 de SQLpedia.",
                    "pista"
                );
            });

        document.getElementById("asset-simular")
            .addEventListener("click", () => {
                this.simularEliminacion();
            });

        try {

            const db = await Database.restaurarVictoria();

            if (
                Missions.misionActual?.id !== "victoria" ||
                Missions.retoActual?.id !== 4
            ) return;

            const estado =
                Database.obtenerEstadoVictoria(db);

            this.actualizarColeccionRetirada(estado);

            if (Missions.estaCompletado("victoria", 4)) {

                this.mostrarRetirada(
                    this.resultados[4] || estado
                );

                Missions.completarReto();
            }

        } catch (error) {

            Missions.mostrarFeedback(
                error.message,
                "error"
            );
        }
    },


    // ======================================
    // ACTUALIZAR COLECCION DESDE SQLITE
    // ======================================

    actualizarColeccionRetirada(estado) {

        const coleccion = this.obtenerColeccion(estado);

        const contenedor = document.getElementById(
            "asset-coleccion"
        );

        if (!contenedor) return;

        document.getElementById("asset-total")
            .textContent = coleccion.length;

        document.getElementById("asset-valor")
            .textContent = this.dinero(
                coleccion.reduce(
                    (total, coche) =>
                        total + Number(coche.precio),
                    0
                )
            );

        document.getElementById("asset-pendientes")
            .textContent = coleccion.some(
                coche => coche.id_garaje === 2
            ) ? "1" : "0";

        contenedor.innerHTML = coleccion.map(
            coche => this.tarjetaRetirada(coche)
        ).join("");
    },


    // ======================================
    // DEMOSTRACION DE DELETE SIN WHERE
    // ======================================

    async simularEliminacion() {

        const panel = document.getElementById(
            "asset-simulacion"
        );

        const boton = document.getElementById(
            "asset-simular"
        );

        if (!panel || !boton) return;

        boton.disabled = true;

        panel.hidden = false;
        panel.textContent = "Ejecutando prueba segura...";

        try {

            const antes = await Database.obtenerRegistros(
                "victoria",
                "garaje"
            );

            const resultado =
                await Database.probarModificacion(
                    "victoria",
                    "DELETE FROM garaje;"
                );

            if (!resultado.correcto) {
                throw new Error(resultado.error);
            }

            const despues = resultado.estado.garaje;

            const eliminados =
                antes.length - despues.length;

            const propios = antes.filter(
                fila => fila.id_jugador === 1
            ).length;

            const ajenos = eliminados - propios;

            panel.innerHTML = `

                <div class="asset-alerta">

                    <span>⚠ ELIMINACIÓN MASIVA DETECTADA</span>

                    <h2>${eliminados} registros eliminados</h2>

                    <p>
                        Resultado de ejecutar DELETE
                        sin utilizar WHERE.
                    </p>

                    <div class="asset-impacto">

                        <article>
                            <small>ANTES</small>
                            <strong>${antes.length}</strong>
                            <span>Registros</span>
                        </article>

                        <article>
                            <small>DESPUÉS</small>
                            <strong>${despues.length}</strong>
                            <span>Registros</span>
                        </article>

                        <article>
                            <small>PERDIDOS</small>
                            <strong>${eliminados}</strong>
                            <span>Registros</span>
                        </article>

                    </div>

                    <p>
                        Vehículos de tu garaje afectados:
                        <strong>${propios}</strong>.
                    </p>

                    <p>
                        Vehículos de otros jugadores afectados:
                        <strong>${ajenos}</strong>.
                    </p>

                </div>

                <div class="asset-protegido">

                    ✓ PRUEBA FINALIZADA

                    <p>
                        La copia temporal ha sido descartada.
                        Tu colección original permanece intacta.
                    </p>

                </div>

                <button id="asset-restaurar"
                        class="asset-boton-secundario">
                    CERRAR RESULTADO DE LA PRUEBA
                </button>
            `;

            document.getElementById("asset-restaurar")
                .addEventListener("click", () => {
                    panel.hidden = true;
                    panel.innerHTML = "";
                    boton.disabled = false;
                });

        } catch (error) {

            panel.textContent = error.message;
            boton.disabled = false;
        }
    },


    // ======================================
    // RESULTADO DE LA RETIRADA
    // ======================================

    mostrarRetirada(estado) {

        const contenedor = document.getElementById(
            "victoria-resultado-4"
        );

        if (!contenedor) return;

        this.actualizarColeccionRetirada(estado);

        const coleccion = this.obtenerColeccion(estado);

        const golf = estado.vehiculos.find(
            v => v.id_vehiculo === 2
        );

        const eliminado = !estado.garaje.some(
            fila => fila.id_garaje === 2
        );

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <section class="asset-exito">

                <span class="asset-etiqueta">
                    REMOVAL CONFIRMED
                </span>

                <div class="asset-sello">✓</div>

                <h2>RETIRADA COMPLETADA</h2>

                <p>
                    Volkswagen Golf GTI eliminado
                    correctamente de tu garaje.
                </p>

                <div class="asset-impacto">

                    <article>
                        <small>ANTES</small>
                        <strong>${coleccion.length + 1}</strong>
                        <span>Vehículos</span>
                    </article>

                    <article>
                        <small>DESPUÉS</small>
                        <strong>${coleccion.length}</strong>
                        <span>Vehículos</span>
                    </article>

                    <article>
                        <small>RETIRADOS</small>
                        <strong>1</strong>
                        <span>Vehículo</span>
                    </article>

                </div>

            </section>

            <section class="asset-panel asset-contenido">

                <span class="asset-etiqueta">
                    DATABASE INTEGRITY REPORT
                </span>

                <h3>Informe de integridad</h3>

                <div class="asset-comprobacion">

                    <span>${eliminado ? "✓" : "✗"}</span>

                    <div>
                        <strong>Tabla garaje</strong>
                        <p>
                            Registro id_garaje = 2 eliminado.
                        </p>
                    </div>

                </div>

                <div class="asset-comprobacion">

                    <span>${golf ? "✓" : "✗"}</span>

                    <div>
                        <strong>Tabla vehiculos</strong>
                        <p>
                            El Golf GTI sigue existiendo
                            en el catálogo de vehículos.
                        </p>
                    </div>

                </div>

                <div class="asset-comprobacion">

                    <span>✓</span>

                    <div>
                        <strong>Registros protegidos</strong>
                        <p>
                            Los demás vehículos permanecen
                            sin modificaciones.
                        </p>
                    </div>

                </div>

            </section>

            <section class="asset-panel asset-contenido">

                <span class="asset-etiqueta">
                    UPDATED PRIVATE COLLECTION
                </span>

                <h3>Tu garaje actualizado</h3>

                <div class="asset-grid">

                    ${coleccion.map(
                        coche => this.tarjetaRetirada(
                            coche,
                            false
                        )
                    ).join("")}

                </div>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>

                    <p>
                        Perfecto. Sabes crear, modificar
                        y eliminar información sin poner
                        en peligro nuestros activos.
                        Solo queda una última prueba.
                        Vamos a adquirir un negocio,
                        pero esta vez no podemos permitirnos
                        que una operación quede a medias.
                    </p>
                </div>

            </div>
        `;
    }
});


// ACTIVAR RETO 4

Missions.registro.victoria.retos.find(
    reto => reto.id === 4
).render = () => VictoriaGame.mostrarReto4();

// ==========================================
// VICTORIA - RETO 5
// SALVA TU IMPERIO
// ==========================================

VictoriaGame.retos[5] = {
    titulo: "Salva tu imperio",
    xp: 250,

    solucion: `
        BEGIN TRANSACTION;

        UPDATE jugadores
        SET saldo = saldo - 2000
        WHERE id_jugador = 1;

        INSERT INTO negocios
            (id_negocio, id_jugador, nombre, ingresos)
        VALUES
            (1, 1, 'Old Gym Vice City', 0);

        COMMIT;
    `,

    requisitos: [
        {
            titulo: "Inicio de la transacción",
            patron: /\bBEGIN\b/i,
            mensaje: "Inicia una transacción mediante BEGIN."
        },
        {
            titulo: "Actualización del saldo",
            patron: /\bUPDATE\b/i,
            mensaje: "Actualiza el saldo del jugador."
        },
        {
            titulo: "Registro del negocio",
            patron: /\bINSERT\s+INTO\b/i,
            mensaje: "Registra el nuevo negocio mediante INSERT."
        },
        {
            titulo: "Confirmación de la transacción",
            patron: /\bCOMMIT\b/i,
            mensaje: "Confirma la transacción mediante COMMIT."
        }
    ]
};

VictoriaGame.validarReto5 = async function(codigo) {

    const resultado =
        await Validators.validarModificacion(
            "victoria",
            codigo,
            this.retos[5]
        );

    if (!resultado.correcto) return resultado;

    let copia = null;

    try {

        copia = await Database.copiarBase("victoria");

        const operaciones = [];

        for (const sentencia of copia.iterateStatements(codigo)) {

            const sql = sentencia.getSQL()
                .replace(/--[^\n]*/g, "")
                .replace(/\/\*[\s\S]*?\*\//g, "")
                .trim();

            const operacion =
                sql.match(/^[a-z]+/i)?.[0].toUpperCase();

            if (operacion) {
                operaciones.push(operacion);
            }

            while (sentencia.step()) {}
        }

        const relevantes = operaciones.filter(
            op => op !== "SELECT"
        );

        const correcta =
            JSON.stringify(relevantes) ===
            JSON.stringify([
                "BEGIN",
                "UPDATE",
                "INSERT",
                "COMMIT"
            ]);

        if (!correcta) {

            resultado.correcto = false;

            resultado.errores.push(
                "Realiza el descuento y el registro del " +
                "negocio dentro de una misma transacción. " +
                "Orden esperado: BEGIN, UPDATE, INSERT y COMMIT."
            );
        }

        return resultado;

    } catch (error) {

        return {
            correcto: false,
            errores: [error.message],
            comprobaciones: [],
            resultados: []
        };

    } finally {

        if (copia) copia.close();
    }
};


Object.assign(VictoriaGame, {

    async laboratorioIntegridad() {

        const panel = document.getElementById("finance-lab-1");
        const boton = document.getElementById("finance-probar-fk");

        if (!panel || !boton) return;

        boton.disabled = true;
        panel.hidden = false;

        try {

            const resultado =
                await Database.probarModificacion(
                    "victoria",
                    `INSERT INTO garaje
                        (id_jugador, id_vehiculo, color)
                     VALUES
                        (1, 999, 'Negro');`
                );

            const protegida =
                !resultado.correcto &&
                /FOREIGN KEY/i.test(resultado.error);

            panel.innerHTML = `
                <div class="finance-alerta">
                    <strong>
                        ${protegida
                            ? "✓ OPERACIÓN BLOQUEADA"
                            : "ERROR EN LA COMPROBACIÓN"}
                    </strong>

                    <p>${this.escapar(
                        resultado.error || "Resultado inesperado"
                    )}</p>

                    <p>
                        El vehículo 999 no existe en la tabla
                        vehiculos. La clave foránea impide
                        registrar una referencia inexistente.
                    </p>
                </div>

                <div class="finance-protegido">
                    ${protegida
                        ? "✓ Integridad referencial verificada"
                        : "Revisa las restricciones de la base de datos"}
                </div>
            `;

            this.integridadVerificada = protegida;
            this.actualizarAccesoFinal();

        } catch (error) {

            panel.textContent = error.message;

        } finally {

            boton.disabled = false;
        }
    },


    async laboratorioRollback() {

        const panel = document.getElementById("finance-lab-2");
        const boton = document.getElementById("finance-probar-rollback");

        if (!panel || !boton) return;

        boton.disabled = true;
        panel.hidden = false;

        let copia = null;

        try {

            copia = await Database.copiarBase("victoria");

            const obtenerSaldo = () =>
                copia.exec(`
                    SELECT saldo
                    FROM jugadores
                    WHERE id_jugador = 1;
                `)[0].values[0][0];

            const antes = obtenerSaldo();

            copia.run("BEGIN TRANSACTION;");

            copia.run(`
                INSERT INTO negocios
                    (id_negocio, id_jugador, nombre, ingresos)
                VALUES
                    (99, 1, 'Negocio de prueba', 0);
            `);

            let errorDetectado = null;

            try {

                copia.run(`
                    UPDATE jugadores
                    SET saldo = saldo - 50000
                    WHERE id_jugador = 1;
                `);

            } catch (error) {

                errorDetectado = error.message;
            }

            const pendiente = copia.exec(`
                SELECT COUNT(*)
                FROM negocios
                WHERE id_negocio = 99;
            `)[0].values[0][0];

            copia.run("ROLLBACK;");

            const despues = obtenerSaldo();

            const negocioRestante = copia.exec(`
                SELECT COUNT(*)
                FROM negocios
                WHERE id_negocio = 99;
            `)[0].values[0][0];

            const protegida =
                /CHECK/i.test(errorDetectado || "") &&
                pendiente === 1 &&
                antes === despues &&
                negocioRestante === 0;

            panel.innerHTML = `

                <div class="finance-log">

                    <div>
                        <code>BEGIN TRANSACTION</code>
                        <span class="finance-ok">OK</span>
                    </div>

                    <div>
                        <code>INSERT INTO negocios</code>
                        <span class="finance-ok">OK</span>
                    </div>

                    <div>
                        <code>UPDATE jugadores</code>
                        <span class="finance-error">
                            ${errorDetectado ? "ERROR" : "OK"}
                        </span>
                    </div>

                    <div>
                        <code>ROLLBACK</code>
                        <span class="finance-ok">OK</span>
                    </div>

                </div>

                <div class="finance-alerta">
                    <strong>OPERACIÓN NO AUTORIZADA</strong>
                    <p>
                        ${this.escapar(
                            errorDetectado || "Sin error detectado"
                        )}
                    </p>
                    <p>
                        El saldo no puede ser negativo debido
                        a la restricción CHECK.
                    </p>
                </div>

                <div class="finance-kpis">

                    <article>
                        <small>SALDO INICIAL</small>
                        <strong>${this.dinero(antes)}</strong>
                    </article>

                    <article>
                        <small>SALDO TRAS ROLLBACK</small>
                        <strong>${this.dinero(despues)}</strong>
                    </article>

                    <article>
                        <small>NEGOCIOS DE PRUEBA</small>
                        <strong>${negocioRestante}</strong>
                    </article>

                </div>

                <div class="finance-protegido">
                    ${protegida
                        ? "✓ TRANSACCIÓN REVERTIDA CORRECTAMENTE"
                        : "ERROR DE VERIFICACIÓN"}

                    <p>
                        ROLLBACK ha deshecho el registro
                        del negocio que se había realizado
                        antes del error.
                    </p>
                </div>
            `;

            this.rollbackVerificado = protegida;
            this.actualizarAccesoFinal();

        } catch (error) {

            panel.textContent = error.message;

        } finally {

            if (copia) copia.close();
            boton.disabled = false;
        }
    },


    actualizarAccesoFinal() {

        const boton = document.getElementById(
            "victoria-terminal-5"
        );

        const estado = document.getElementById(
            "finance-autorizacion"
        );

        if (!boton || !estado) return;

        const autorizado =
            this.integridadVerificada &&
            this.rollbackVerificado;

        boton.disabled = !autorizado;

        estado.textContent = autorizado
            ? "✓ OPERACIÓN FINANCIERA AUTORIZADA"
            : "Completa las dos comprobaciones de seguridad.";

        estado.classList.toggle(
            "finance-autorizado",
            Boolean(autorizado)
        );
    }
});

// ==========================================
// VICTORIA ENTERPRISES
// FINANCIAL CONTROL CENTER
// ==========================================

Object.assign(VictoriaGame, {

    async mostrarReto5() {

        this.integridadVerificada = false;
        this.rollbackVerificado = false;

        Missions.contenido.innerHTML = `

            <span class="mision-etiqueta">
                RETO 05 · FINAL MISSION · 250 XP
            </span>

            <h3>Salva tu imperio</h3>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>
                    <p>
                        Has llegado más lejos de lo que esperaba.
                        Ha llegado el momento de adquirir
                        tu primer negocio.
                        Pero antes quiero asegurarme de que
                        sabes proteger nuestro dinero.
                        Si algo falla, toda la operación
                        debe poder revertirse.
                    </p>
                </div>

            </div>

            <section class="finance-panel">

                <header class="finance-header">

                    <div class="finance-logo">VE</div>

                    <div>
                        <strong>VICTORIA ENTERPRISES</strong>
                        <small>FINANCIAL CONTROL CENTER</small>
                    </div>

                    <span class="finance-online">
                        ● SECURE CONNECTION
                    </span>

                </header>

                <div class="finance-hero">

                    <span class="finance-etiqueta">
                        FINAL OPERATION · CLASSIFIED
                    </span>

                    <h2>PROTECT YOUR<br>EMPIRE.</h2>

                    <p>
                        Private banking · Asset management
                        · Database security
                    </p>

                </div>

                <div class="finance-contenido">

                    <div class="finance-kpis">

                        <article>
                            <small>SALDO DISPONIBLE</small>
                            <strong id="finance-saldo">—</strong>
                        </article>

                        <article>
                            <small>INVERSIÓN PREVISTA</small>
                            <strong>$2.000</strong>
                        </article>

                        <article>
                            <small>SALDO ESTIMADO</small>
                            <strong id="finance-previsto">—</strong>
                        </article>

                    </div>

                    <p class="finance-nota">
                        Cuenta empresarial de la base de datos
                        de Victoria. Independiente del HUD.
                    </p>

                </div>

            </section>

            <section class="finance-panel finance-contenido">

                <span class="finance-etiqueta">
                    SECURITY CHECKPOINT · 01
                </span>

                <h3>Integridad referencial</h3>

                <p>
                    El sistema ha detectado una solicitud
                    de registro de un vehículo inexistente.
                    Comprueba si la base de datos es capaz
                    de bloquearla.
                </p>

                <pre class="finance-codigo">INSERT INTO garaje
    (id_jugador, id_vehiculo, color)
VALUES
    (1, 999, 'Negro');</pre>

                <button id="finance-probar-fk"
                        class="finance-boton">
                    COMPROBAR INTEGRIDAD
                </button>

                <div id="finance-lab-1" hidden></div>

            </section>

            <section class="finance-panel finance-contenido">

                <span class="finance-etiqueta">
                    SECURITY CHECKPOINT · 02
                </span>

                <h3>Protocolo de emergencia</h3>

                <p>
                    Una operación intenta registrar
                    un negocio y descontar $50.000
                    de una cuenta que no dispone
                    de saldo suficiente.
                </p>

                <p>
                    Comprueba qué sucede cuando se produce
                    un error y ejecutamos ROLLBACK.
                </p>

                <div class="finance-flujo">

                    <span>BEGIN</span>
                    <span>→</span>
                    <span>INSERT</span>
                    <span>→</span>
                    <span class="finance-peligro">ERROR</span>
                    <span>→</span>
                    <span>ROLLBACK</span>

                </div>

                <button id="finance-probar-rollback"
                        class="finance-boton">
                    ACTIVAR PROTOCOLO ROLLBACK
                </button>

                <div id="finance-lab-2" hidden></div>

            </section>

            <section class="finance-panel finance-contenido">

                <span class="finance-etiqueta">
                    FINAL ACQUISITION · 03
                </span>

                <h3>Adquiere tu primer negocio</h3>

                <div class="finance-negocio">

                    <img
                        src="assets/propiedades/old_gym.png"
                        alt="Gimnasio Old Gym Vice City">

                    <div>
                        <small>BUSINESS ACQUISITION</small>
                        <h2>Old Gym Vice City</h2>
                        <strong>$2.000</strong>
                        <p>
                            Gimnasio clásico de boxeo y musculación.
                            Un negocio con historia en el corazón de Vice City.
                        </p>
                    </div>

                </div>

                <div class="finance-instrucciones">

                    <article>
                        <span>01</span>
                        <div>
                            <strong>Inicia la transacción</strong>
                            <p>Utiliza BEGIN TRANSACTION.</p>
                        </div>
                    </article>

                    <article>
                        <span>02</span>
                        <div>
                            <strong>Realiza el pago</strong>
                            <p>
                                Resta 2000 al saldo del
                                jugador con id_jugador = 1
                                en la tabla jugadores.
                            </p>
                        </div>
                    </article>

                    <article>
                        <span>03</span>
                        <div>
                            <strong>Registra el negocio</strong>

                            <div class="finance-datos">
                                <div>
                                    <code>id_negocio</code>
                                    <strong>1</strong>
                                </div>
                                <div>
                                    <code>id_jugador</code>
                                    <strong>1</strong>
                                </div>
                                <div>
                                    <code>nombre</code>
                                    <strong>Old Gym Vice City</strong>
                                </div>
                                <div>
                                    <code>ingresos</code>
                                    <strong>0</strong>
                                </div>
                            </div>

                            <p>Tabla: negocios.</p>
                        </div>
                    </article>

                    <article>
                        <span>04</span>
                        <div>
                            <strong>Confirma la adquisición</strong>
                            <p>Finaliza mediante COMMIT.</p>
                        </div>
                    </article>

                </div>

                <div id="finance-autorizacion"
                     class="finance-autorizacion">

                    Completa las dos comprobaciones de seguridad.

                </div>

                <button id="victoria-terminal-5"
                        class="finance-boton"
                        disabled>

                    AUTORIZAR TRANSACCIÓN →

                </button>

                <button id="victoria-pista-5"
                        class="finance-boton-secundario">

                    SOLICITAR PISTA

                </button>

            </section>

            <section id="victoria-resultado-5" hidden>
            </section>
        `;

        document.getElementById("finance-probar-fk")
            .addEventListener("click", () => {
                this.laboratorioIntegridad();
            });

        document.getElementById("finance-probar-rollback")
            .addEventListener("click", () => {
                this.laboratorioRollback();
            });

        document.getElementById("victoria-terminal-5")
            .addEventListener("click", () => {
                this.abrirModificacion(5);
            });

        document.getElementById("victoria-pista-5")
            .addEventListener("click", () => {

                Missions.mostrarFeedback(
                    "Una transacción agrupa varias operaciones. " +
                    "Comienza con BEGIN TRANSACTION, actualiza " +
                    "el saldo mediante UPDATE, registra el negocio " +
                    "mediante INSERT y termina con COMMIT. " +
                    "Consulta las lecciones 14 y 15 de SQLpedia.",
                    "pista"
                );
            });

        try {

            const db = await Database.restaurarVictoria();

            if (
                Missions.misionActual?.id !== "victoria" ||
                Missions.retoActual?.id !== 5
            ) return;

            const estado = Database.obtenerEstadoVictoria(db);

            const jugador = estado.jugadores.find(
                j => j.id_jugador === 1
            );

            const completado =
                Missions.estaCompletado("victoria", 5);

            document.getElementById("finance-saldo")
                .textContent = this.dinero(jugador.saldo);

            document.getElementById("finance-previsto")
                .textContent = this.dinero(
                    completado
                        ? jugador.saldo
                        : jugador.saldo - 2000
                );

            if (completado) {

                this.mostrarImperio(
                    this.resultados[5] || estado
                );

                Missions.completarReto();
            }

        } catch (error) {

            Missions.mostrarFeedback(
                error.message,
                "error"
            );
        }
    },


    // ======================================
    // RESULTADO DE LA ADQUISICION
    // ======================================

    mostrarImperio(estado) {

        const contenedor = document.getElementById(
            "victoria-resultado-5"
        );

        if (!contenedor) return;

        const jugador = estado.jugadores.find(
            j => j.id_jugador === 1
        );

        const negocio = estado.negocios.find(
            n => n.id_negocio === 1 &&
                 n.id_jugador === 1
        );

        if (!jugador || !negocio) return;

        const coches = this.obtenerColeccion(estado);

        const propiedades = estado.propiedades.filter(
            p => p.id_jugador === 1
        );

        document.getElementById("finance-saldo")
            .textContent = this.dinero(jugador.saldo);

        contenedor.hidden = false;

        contenedor.innerHTML = `

            <section class="finance-exito">

                <span class="finance-etiqueta">
                    TRANSACTION COMMITTED
                </span>

                <div class="finance-sello">✓</div>

                <h2>ADQUISICIÓN COMPLETADA</h2>

                <p>
                    La transacción se ha confirmado.
                    Old Gym Vice City ya forma parte
                    de tu patrimonio.
                </p>

                <div class="finance-kpis">

                    <article>
                        <small>SALDO ANTERIOR</small>
                        <strong>
                            ${this.dinero(jugador.saldo + 2000)}
                        </strong>
                    </article>

                    <article>
                        <small>INVERSIÓN</small>
                        <strong>-$2.000</strong>
                    </article>

                    <article>
                        <small>SALDO FINAL</small>
                        <strong>
                            ${this.dinero(jugador.saldo)}
                        </strong>
                    </article>

                </div>

                <div class="finance-log">

                    <div>
                        <code>BEGIN TRANSACTION</code>
                        <span class="finance-ok">OK</span>
                    </div>

                    <div>
                        <code>UPDATE jugadores</code>
                        <span class="finance-ok">OK</span>
                    </div>

                    <div>
                        <code>INSERT INTO negocios</code>
                        <span class="finance-ok">OK</span>
                    </div>

                    <div>
                        <code>COMMIT</code>
                        <span class="finance-ok">OK</span>
                    </div>

                </div>

            </section>

            <section class="finance-panel finance-contenido">

                <span class="finance-etiqueta">
                    PRIVATE BUSINESS PORTFOLIO
                </span>

                <h3>Tu nuevo negocio</h3>

                <div class="finance-negocio">

                    <img
                        src="assets/propiedades/old_gym.png"
                        alt="Imagen ilustrativa de Old Gym Vice City">

                    <div>
                        <small>PROPIEDAD REGISTRADA</small>

                        <h2>${this.escapar(negocio.nombre)}</h2>

                        <p>
                            Titular: Jugador ${negocio.id_jugador}
                        </p>

                        <p>
                            Ingresos registrados:
                            ${this.dinero(negocio.ingresos)}
                        </p>

                        <span class="finance-ok">
                            ● NEGOCIO ACTIVO
                        </span>
                    </div>

                </div>

            </section>

            <section class="finance-panel finance-contenido">

                <span class="finance-etiqueta">
                    YOUR EMPIRE · DATABASE SUMMARY
                </span>

                <h3>Tu patrimonio en Vice City</h3>

                <div class="finance-kpis">

                    <article>
                        <small>VEHÍCULOS</small>
                        <strong>${coches.length}</strong>
                    </article>

                    <article>
                        <small>PROPIEDADES</small>
                        <strong>${propiedades.length}</strong>
                    </article>

                    <article>
                        <small>NEGOCIOS</small>
                        <strong>
                            ${estado.negocios.filter(
                                n => n.id_jugador === 1
                            ).length}
                        </strong>
                    </article>

                </div>

                <div class="finance-protegido">
                    ✓ OPERACIÓN COMPLETADA E INTEGRIDAD VERIFICADA
                </div>

            </section>

            <div class="mision-dialogo">

                <img src="${this.avatar}" alt="Victoria">

                <div>
                    <strong>Victoria</strong>

                    <p>
                        Llegaste a Vice City sin nada.
                        Ahora tienes conocimientos,
                        propiedades, vehículos y un negocio.
                        Has demostrado que sabes controlar
                        los datos y proteger tu patrimonio.
                        Enhorabuena. Vice City es tuya.
                    </p>
                </div>

            </div>
        `;
    }
});


// ACTIVAR RETO 5

Missions.registro.victoria.retos.find(
    reto => reto.id === 5
).render = () => VictoriaGame.mostrarReto5();
