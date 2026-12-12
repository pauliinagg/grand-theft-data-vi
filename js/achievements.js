
const Achievements = {

    catalogo: [

        {
            id: "maestro_claves",
            icono: "🔑",
            nombre: "Maestro de las claves",
            descripcion: "Domina las claves primarias y foráneas.",
            requisito: "Supera el reto 2 de Lucía.",
            color: "#00e5ff",
            comprobar: p =>
                p.retosCompletados.includes("lucia-2")
        },

        {
            id: "arquitecto_datos",
            icono: "🏗️",
            nombre: "Arquitecto de datos",
            descripcion: "Construye una base de datos relacional.",
            requisito: "Completa la misión de Lucía.",
            color: "#ff329d",
            comprobar: p =>
                p.misionesCompletadas.includes("lucia")
        },

        {
            id: "detective_sql",
            icono: "🔍",
            nombre: "Detective SQL",
            descripcion: "Transforma los datos en información.",
            requisito: "Completa la misión de Dante.",
            color: "#38bdf8",
            comprobar: p =>
                p.misionesCompletadas.includes("dante")
        },

        {
            id: "guardian_datos",
            icono: "🛡️",
            nombre: "Guardián de los datos",
            descripcion: "Modifica datos de forma controlada.",
            requisito: "Supera el reto 4 de Victoria.",
            color: "#22c55e",
            comprobar: p =>
                p.retosCompletados.includes("victoria-4")
        },

        {
            id: "experto_transacciones",
            icono: "💎",
            nombre: "Experto en transacciones",
            descripcion: "Protege la integridad de tus operaciones.",
            requisito: "Supera el reto 5 de Victoria.",
            color: "#a855f7",
            comprobar: p =>
                p.retosCompletados.includes("victoria-5")
        },

        {
            id: "leyenda_vice_city",
            icono: "👑",
            nombre: "Leyenda de Vice City",
            descripcion: "Domina las tres áreas de SQL.",
            requisito: "Completa las tres misiones.",
            color: "#ffc857",
            comprobar: p =>
                ["lucia", "dante", "victoria"].every(
                    id => p.misionesCompletadas.includes(id)
                )
        }
    ],

    cola: [],

    notificando: false,

    sincronizar(notificar = false) {

        if (!partida) return;

        if (!Array.isArray(partida.insignias)) {

            partida.insignias = [];
        }

        const nuevas = [];

        for (const insignia of this.catalogo) {

            if (
                insignia.comprobar(partida) &&
                !partida.insignias.includes(insignia.id)
            ) {

                partida.insignias.push(insignia.id);

                nuevas.push(insignia);
            }
        }

        if (nuevas.length) {

            Progress.guardar(partida);
        }

        if (notificar) {

            this.cola.push(...nuevas);

            this.mostrarSiguienteAviso();
        }
    },

    mostrarSiguienteAviso() {

        if (
            this.notificando ||
            !this.cola.length
        ) return;

        this.notificando = true;

        const insignia = this.cola.shift();

        const aviso = document.createElement("div");

        aviso.className = "achievement-toast";

        aviso.setAttribute("role", "status");

        aviso.style.setProperty(
            "--achievement-color",
            insignia.color
        );

        aviso.innerHTML = `

            <div class="achievement-toast-icon">
                ${insignia.icono}
            </div>

            <div>

                <small>INSIGNIA DESBLOQUEADA</small>

                <strong>${insignia.nombre}</strong>

                <p>${insignia.descripcion}</p>

            </div>
        `;

        // Mostrar dentro del diálogo activo,
        // si existe, para que sea visible.

        const dialogos = [
            ...document.querySelectorAll("dialog[open]")
        ];

        const contenedor =
            dialogos.at(-1) || document.body;

        contenedor.appendChild(aviso);

        setTimeout(() => {

            aviso.remove();

            this.notificando = false;

            this.mostrarSiguienteAviso();

        }, 3500);
    },

    tarjeta(insignia) {

        const desbloqueada =
            partida.insignias.includes(insignia.id);

        return `

            <article
                class="achievement-card ${
                    desbloqueada
                        ? "achievement-unlocked"
                        : "achievement-locked"
                }"
                style="--achievement-color:${insignia.color}"
            >

                <div class="achievement-icon">

                    ${desbloqueada ? insignia.icono : "🔒"}

                </div>

                <div>

                    <small>
                        ${
                            desbloqueada
                                ? "DESBLOQUEADA"
                                : "PENDIENTE"
                        }
                    </small>

                    <h3>${insignia.nombre}</h3>

                    <p>${insignia.descripcion}</p>

                    <span>${insignia.requisito}</span>

                </div>

            </article>
        `;
    },

    mostrarPerfil() {

        this.sincronizar();

        const nivel = Progress.obtenerNivel(partida.xp);

        const porcentaje = Math.min(
            100,
            Math.round(partida.xp / 1500 * 100)
        );

        const insigniasObtenidas =
            this.catalogo.filter(
                i => partida.insignias.includes(i.id)
            ).length;

        Phone.contenido.innerHTML = `

            <div class="achievement-profile">

                <header class="achievement-profile-header">

                    <div class="achievement-profile-avatar">

                        ${Economy.imperioCompletado()
                            ? "👑"
                            : "👤"}

                    </div>

                    <small>VICE CITY PLAYER</small>

                    <h2>${nivel.nombre}</h2>

                    <span>NIVEL ${nivel.numero}</span>

                    <div class="achievement-progress">

                        <div style="width:${porcentaje}%">
                        </div>

                    </div>

                    <p>${partida.xp} / 1500 XP</p>

                </header>

                <div class="achievement-stats">

                    <div>
                        <strong>${partida.misionesCompletadas.length}/3</strong>
                        <small>MISIONES</small>
                    </div>

                    <div>
                        <strong>${partida.retosCompletados.length}/14</strong>
                        <small>RETOS</small>
                    </div>

                    <div>
                        <strong>${insigniasObtenidas}/6</strong>
                        <small>INSIGNIAS</small>
                    </div>

                    <div>
                        <strong>${partida.leccionesCompletadas.length}/15</strong>
                        <small>LECCIONES</small>
                    </div>

                </div>

                <div class="achievement-balance">

                    <small>SALDO PERSONAL</small>

                    <strong>
                        ${Economy.dinero(partida.dinero)}
                    </strong>

                </div>

                <h3 class="achievement-section-title">
                    COLECCIÓN DE INSIGNIAS
                </h3>

                ${this.catalogo
                    .map(i => this.tarjeta(i))
                    .join("")}

                ${
                    Economy.imperioCompletado()

                        ? `
                            <button
                                id="achievement-ver-final"
                                class="economy-boton"
                            >
                                VER MI VICTORIA 👑
                            </button>
                        `

                        : ""
                }

            </div>
        `;

        document.getElementById("achievement-ver-final")
            ?.addEventListener("click", () => {

                Phone.cerrar();

                Victory.abrir();
            });
    }
};


// ==========================================
// PANTALLA FINAL
// ==========================================

const Victory = {

    dialogo: null,

    inicializar() {

        this.dialogo = document.createElement("dialog");

        this.dialogo.id = "victory-final";

        this.dialogo.className = "victory-final";

        document.body.appendChild(this.dialogo);
    },

    abrir() {

        if (!partida || !Economy.imperioCompletado()) {

            mostrarModal(
                "Recompensa bloqueada",
                "Completa las tres misiones para acceder."
            );

            return;
        }

        Achievements.sincronizar();

        const insignias = Achievements.catalogo.filter(
            i => partida.insignias.includes(i.id)
        );

        this.dialogo.innerHTML = `

            <div class="victory-hero">

                <button
                    id="victory-cerrar"
                    class="victory-close"
                    aria-label="Cerrar pantalla final"
                >
                    ✕
                </button>

                <div class="victory-hero-content">

                    <small>GRAND THEFT DATA VI</small>

                    <div class="victory-crown">👑</div>

                    <h1>VICE CITY<br>ES TUYA</h1>

                    <p>
                        De recién llegado a magnate de los datos.
                    </p>

                    <span class="victory-rank">
                        LEYENDA DE VICE CITY
                    </span>

                </div>

            </div>

            <div class="victory-body">

                <h2>Has construido tu imperio</h2>

                <p class="victory-intro">
                    Has diseñado bases de datos,
                    consultado información empresarial
                    y gestionado datos mediante SQL.
                    Ahora Vice City está en tus manos.
                </p>

                <div class="victory-stats">

                    <div>
                        <strong>3/3</strong>
                        <small>MISIONES</small>
                    </div>

                    <div>
                        <strong>14/14</strong>
                        <small>RETOS</small>
                    </div>

                    <div>
                        <strong>${partida.xp}</strong>
                        <small>EXPERIENCIA</small>
                    </div>

                    <div>
                        <strong>${insignias.length}/6</strong>
                        <small>INSIGNIAS</small>
                    </div>

                </div>

                <h3>LOS CONOCIMIENTOS QUE HAS ADQUIRIDO</h3>

                <div class="victory-skills">

                    <article>

                        <span>01</span>

                        <img
                            src="assets/avatares/FOTO_PERFIL_LUCIA.webp"
                            alt="Lucía"
                        >

                        <div>

                            <h4>Arquitectura de datos</h4>

                            <p>
                                Tablas, tipos de datos,
                                claves, relaciones y CREATE TABLE.
                            </p>

                        </div>

                    </article>

                    <article>

                        <span>02</span>

                        <img
                            src="assets/avatares/FOTO_PERFIL_DANTE.webp"
                            alt="Dante"
                        >

                        <div>

                            <h4>Inteligencia empresarial</h4>

                            <p>
                                SELECT, WHERE, ORDER BY,
                                INNER JOIN y funciones de agregación.
                            </p>

                        </div>

                    </article>

                    <article>

                        <span>03</span>

                        <img
                            src="assets/avatares/FOTO_PERFIL_VICTORIA.webp"
                            alt="Victoria"
                        >

                        <div>

                            <h4>Administración de datos</h4>

                            <p>
                                INSERT, UPDATE, DELETE,
                                integridad y transacciones.
                            </p>

                        </div>

                    </article>

                </div>

                <div class="victory-medals">

                    ${insignias.map(i => `

                        <div title="${i.nombre}">

                            <span>${i.icono}</span>

                            <small>${i.nombre}</small>

                        </div>

                    `).join("")}

                </div>

                <div class="victory-reward">

                    <img
                        src="assets/escenarios/08_mansion_final.png"
                        alt="Mansión final"
                    >

                    <div>

                        <small>RECOMPENSA DESBLOQUEADA</small>

                        <h2>Vice City Mansion</h2>

                        <p>
                            Tu nueva residencia.
                            El símbolo de todo lo que has conseguido.
                        </p>

                    </div>

                </div>

                <div class="victory-certificate-form">

                    <h3>TU DIPLOMA DE FINALIZACIÓN</h3>

                    <p>
                        Escribe tu nombre para generar
                        tu reconocimiento de la aventura.
                    </p>

                    <label for="victory-player-name">
                        Nombre del jugador
                    </label>

                    <input
                        id="victory-player-name"
                        type="text"
                        maxlength="80"
                        placeholder="Nombre y apellidos"
                        autocomplete="off"
                    >

                    <button
                        id="victory-diploma"
                        class="victory-button"
                    >
                        GENERAR DIPLOMA
                    </button>

                </div>

                <button
                    id="victory-explorar"
                    class="victory-button victory-secondary"
                >
                    SEGUIR EXPLORANDO VICE CITY
                </button>

            </div>
        `;

        document.getElementById("victory-cerrar")
            .addEventListener("click", () => {

                this.dialogo.close();
            });

        document.getElementById("victory-explorar")
            .addEventListener("click", () => {

                this.dialogo.close();

                mostrarPantalla("mapa");
            });

        document.getElementById("victory-diploma")
            .addEventListener("click", () => {

                const nombre = document.getElementById(
                    "victory-player-name"
                ).value.trim();

                this.generarDiploma(
                    nombre || "Magnate de Vice City"
                );
            });

        this.dialogo.showModal();

        this.dialogo.scrollTop = 0;
    },

    generarDiploma(nombre) {

        if (!Economy.imperioCompletado()) return;

        const canvas = document.createElement("canvas");

        canvas.width = 1600;

        canvas.height = 1000;

        const ctx = canvas.getContext("2d");

        const fondo = ctx.createLinearGradient(
            0, 0, 1600, 1000
        );

        fondo.addColorStop(0, "#10091b");

        fondo.addColorStop(0.5, "#281139");

        fondo.addColorStop(1, "#10091b");

        ctx.fillStyle = fondo;

        ctx.fillRect(0, 0, 1600, 1000);

        ctx.strokeStyle = "#ffc857";

        ctx.lineWidth = 5;

        ctx.strokeRect(45, 45, 1510, 910);

        ctx.strokeStyle = "#ff329d";

        ctx.lineWidth = 2;

        ctx.strokeRect(65, 65, 1470, 870);

        ctx.textAlign = "center";

        ctx.fillStyle = "#ff329d";

        ctx.font = "bold 30px Arial";

        ctx.fillText(
            "GRAND THEFT DATA VI · SQL EDITION",
            800, 140
        );

        ctx.fillStyle = "#ffc857";

        ctx.font = "bold 62px Arial";

        ctx.fillText(
            "DIPLOMA DE FINALIZACIÓN",
            800, 250
        );

        ctx.fillStyle = "#c4b5fd";

        ctx.font = "28px Arial";

        ctx.fillText(
            "Reconocimiento de la aventura educativa",
            800, 320
        );

        let tamano = 60;

        ctx.font = `bold ${tamano}px Arial`;

        while (
            ctx.measureText(nombre).width > 1300 &&
            tamano > 16
        ) {

            tamano--;

            ctx.font = `bold ${tamano}px Arial`;
        }

        ctx.fillStyle = "#ffffff";

        ctx.fillText(nombre, 800, 440);

        ctx.fillStyle = "#ffc857";

        ctx.font = "bold 45px Arial";

        ctx.fillText(
            "LEYENDA DE VICE CITY",
            800, 540
        );

        ctx.fillStyle = "#e2d9ed";

        ctx.font = "26px Arial";

        ctx.fillText(
            "Por completar los 14 retos de las tres misiones SQL.",
            800, 610
        );

        ctx.fillText(
            "Diseño relacional · Consultas · Manipulación de datos",
            800, 660
        );

        ctx.fillStyle = "#00e5ff";

        ctx.font = "bold 30px Arial";

        ctx.fillText(
            "1500 XP  ·  3 MISIONES  ·  6 INSIGNIAS",
            800, 740
        );

        ctx.fillStyle = "#b6a8c9";

        ctx.font = "22px Arial";

        ctx.fillText(
            "0484 Bases de datos · 1.º DAM",
            800, 820
        );

        ctx.fillText(
            new Date().toLocaleDateString("es-ES"),
            800, 860
        );

        ctx.font = "18px Arial";

        ctx.fillText(
            "Reconocimiento lúdico sin validez académica oficial",
            800, 905
        );

        canvas.toBlob(blob => {

            if (!blob) return;

            const url = URL.createObjectURL(blob);

            const enlace = document.createElement("a");

            enlace.href = url;

            enlace.download = "Diploma_Grand_Theft_Data_VI.png";

            enlace.click();

            setTimeout(() => {

                URL.revokeObjectURL(url);

            }, 1000);

        }, "image/png");
    }
};


// ==========================================
// ACTUALIZAR LOCALIZACIONES FISICAS
// ==========================================

const LocationsPlus = {

    abrirOriginal: abrirLocalizacion,

    async abrir(destino) {

        if (destino === "garaje" && partida) {

            const tieneVehiculos =
                partida.vehiculos.length > 0 ||
                partida.retosCompletados.includes("victoria-1");

            localizaciones.garaje.imagen =
                tieneVehiculos

                    ? "assets/escenarios/06_garaje_jugador.png"

                    : "assets/escenarios/07_garaje_vacio.png";

            localizaciones.garaje.titulo =
                tieneVehiculos

                    ? "Tu colección de Vice City"

                    : "Tu colección empieza aquí";

            localizaciones.garaje.descripcion =
                tieneVehiculos

                    ? "Consulta tus vehículos personales y los adquiridos mediante SQL."

                    : "Visita Lifestyle o completa misiones para conseguir vehículos.";
        }

        this.abrirOriginal(destino);

        const boton = document.getElementById(
            "btn-iniciar-mision"
        );

        if (!boton) return;

        if (
            destino === "garaje" &&
            destinoDisponible(destino)
        ) {

            boton.hidden = false;

            boton.textContent = "VER MI COLECCIÓN";

        } else if (
            destino === "mansion" &&
            destinoDisponible(destino)
        ) {

            boton.hidden = false;

            boton.textContent = "CELEBRAR MI VICTORIA 👑";
        }
    }
};


// ==========================================
// INTEGRACION GENERAL
// ==========================================

Victory.inicializar();


// Perfil del teléfono.

Phone.mostrarPerfil = function() {

    Achievements.mostrarPerfil();
};


// Sincronizar las insignias al actualizar
// la experiencia y las recompensas.

const actualizarHUDOriginalAchievements =
    actualizarHUD;

actualizarHUD = function() {

    actualizarHUDOriginalAchievements();

    Achievements.sincronizar(true);
};


// Actualizar el garaje y la mansión.

abrirLocalizacion = function(destino) {

    return LocationsPlus.abrir(destino);
};


// Botones especiales de las localizaciones.

document.getElementById("btn-iniciar-mision")
    .addEventListener("click", evento => {

        if (!partida) return;

        const destino = partida.destinoActual;

        if (destino === "garaje") {

            evento.stopImmediatePropagation();

            Phone.abrir();

            Phone.abrirApp("garaje");

        } else if (
            destino === "mansion" &&
            Economy.imperioCompletado()
        ) {

            evento.stopImmediatePropagation();

            Victory.abrir();
        }

    }, true);


// Añadir acceso al final de la última misión.

const mostrarFinalOriginalAchievements =
    Missions.mostrarFinal;

Missions.mostrarFinal = function(...args) {

    const resultado =
        mostrarFinalOriginalAchievements.apply(
            this,
            args
        );

    if (
        partida &&
        this.misionActual?.id === "victoria" &&
        Economy.imperioCompletado()
    ) {

        if (
            !this.contenido.querySelector(
                "#mision-celebrar-victoria"
            )
        ) {

            const boton =
                document.createElement("button");

            boton.id = "mision-celebrar-victoria";

            boton.className =
                "mision-boton principal-mision";

            boton.textContent =
                "👑 CELEBRAR MI VICTORIA";

            boton.addEventListener("click", () => {

                this.cerrar();

                Victory.abrir();
            });

            this.contenido.appendChild(boton);
        }
    }

    return resultado;
};


// Recuperar las insignias correspondientes
// a las partidas creadas anteriormente.

if (partida) {

    Achievements.sincronizar(false);
}
