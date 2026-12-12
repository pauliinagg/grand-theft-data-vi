
// ======================================
// GRAND THEFT DATA VI
// Navegación y funcionamiento principal
// ======================================

let partida = Progress.cargar();

const pantallas = {
    inicio: document.getElementById("pantalla-inicio"),
    aeropuerto: document.getElementById("pantalla-intro"),
    apartamento: document.getElementById("pantalla-apartamento"),
    mapa: document.getElementById("pantalla-mapa"),
    localizacion: document.getElementById("pantalla-localizacion")
};

const hud = document.getElementById("hud");

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalContenido = document.getElementById("modal-contenido");

const mensajeLucia = document.getElementById("mensaje-lucia");

const btnContinuar = document.getElementById("btn-continuar");


// ======================================
// NAVEGACIÓN
// ======================================


function mostrarPantalla(nombre) {

    if (!pantallas[nombre]) {
        nombre = "apartamento";
    }

    Object.values(pantallas).forEach(pantalla => {
        pantalla.hidden = true;
    });

    pantallas[nombre].hidden = false;

    hud.hidden = nombre === "inicio";

    if (partida && nombre !== "inicio") {

        partida.ubicacion = nombre;

        Progress.guardar(partida);

        actualizarHUD();
    }

    if (nombre === "mapa") {
        actualizarMapa();
    }

    if (nombre === "apartamento" && partida) {

        document.getElementById("btn-mensaje")
            .textContent = partida.mensajeLuciaLeido
            ? "EXPLORAR VICE CITY"
            : "📱 LEER MENSAJE DE LUCÍA";
    }

    window.scrollTo(0, 0);
}



// ======================================
// ACTUALIZAR HUD
// ======================================

function actualizarHUD() {

    if (!partida) return;

    const nivel = Progress.obtenerNivel(partida.xp);

    partida.nivel = nivel.numero;

    document.getElementById("hud-nivel")
        .textContent = `NIVEL ${nivel.numero}`;

    document.getElementById("hud-rango")
        .textContent = nivel.nombre;

    document.getElementById("hud-dinero")
        .textContent = "$" +
        partida.dinero.toLocaleString("es-ES");

    const limites = [0, 300, 700, 1200, 1500];

    const xpActual = limites[nivel.numero - 1];

    const xpSiguiente =
        limites[nivel.numero] || 1500;

    const porcentaje = nivel.numero === 5
        ? 100
        : ((partida.xp - xpActual) /
           (xpSiguiente - xpActual)) * 100;

    document.getElementById("hud-xp")
        .textContent = nivel.numero === 5
        ? `${partida.xp} XP · MÁXIMO`
        : `${partida.xp} / ${xpSiguiente} XP`;

    document.getElementById("barra-xp-relleno")
        .style.width =
        Math.max(0, Math.min(100, porcentaje)) + "%";
}


// ======================================
// NUEVA PARTIDA
// ======================================

document.getElementById("btn-nueva-partida")
    .addEventListener("click", async () => {

        const boton = document.getElementById(
            "btn-nueva-partida"
        );

        if (Progress.existePartida()) {

            const confirmar = window.confirm(
                "Ya tienes una partida guardada. " +
                "¿Quieres empezar de nuevo? " +
                "Se perderá el progreso anterior."
            );

            if (!confirmar) return;
        }

        boton.disabled = true;

        try {

            // Reiniciar las bases de datos.
            await Database.cerrarTodas();

            // Crear una partida completamente nueva.
            partida = Progress.crearPartida();

            sessionStorage.setItem("gtd_nueva_partida", "1");

            window.location.reload();

        } catch (error) {

            console.error(
                "Error al reiniciar la partida:",
                error
            );

            mostrarModal(
                "Error",
                "No se ha podido iniciar una nueva partida."
            );

        } finally {

            boton.disabled = false;
        }
    });


// ======================================
// CONTINUAR PARTIDA
// ======================================

btnContinuar.addEventListener("click", () => {

    partida = Progress.cargar();

    if (!partida) return;

    if (partida.ubicacion === "localizacion") {

        if (destinoDisponible(partida.destinoActual)) {

            abrirLocalizacion(partida.destinoActual);

        } else {

            mostrarPantalla("mapa");
        }

    } else {

        mostrarPantalla(partida.ubicacion);
    }
});


// ======================================
// APARTAMENTO
// ======================================

document.getElementById("btn-apartamento")
    .addEventListener("click", () => {

        mostrarPantalla("apartamento");
    });


// ======================================
// MENSAJE DE LUCÍA
// ======================================

document.getElementById("btn-mensaje")
    .addEventListener("click", () => {

        if (partida.mensajeLuciaLeido) {

            mostrarPantalla("mapa");

        } else {

            mensajeLucia.showModal();
        }
    });

document.getElementById("btn-aceptar-mision")
    .addEventListener("click", () => {

        partida.mensajeLuciaLeido = true;

        Progress.guardar(partida);

        mensajeLucia.close();

        mostrarPantalla("mapa");
    });


// ======================================
// REGRESAR AL APARTAMENTO
// ======================================

document.getElementById("btn-regresar-apartamento")
    .addEventListener("click", () => {

        mostrarPantalla("apartamento");
    });


// ======================================
// MENÚ PRINCIPAL
// ======================================

document.getElementById("btn-menu")
    .addEventListener("click", () => {

        if (partida) {
            Progress.guardar(partida);
        }

        btnContinuar.disabled =
            !Progress.existePartida();

        mostrarPantalla("inicio");
    });


// ======================================
// VENTANAS INFORMATIVAS
// ======================================

function mostrarModal(titulo, contenido) {

    modalTitulo.textContent = titulo;
    modalContenido.textContent = contenido;

    modal.showModal();
}

document.getElementById("btn-instrucciones")
    .addEventListener("click", () => {

        mostrarModal(
            "Cómo jugar",
            "Explora Vice City, consulta SQLpedia " +
            "y completa las misiones de Lucía, " +
            "Dante y Victoria. Resuelve retos de " +
            "bases de datos para conseguir dinero, " +
            "experiencia y nuevas recompensas."
        );
    });

document.getElementById("btn-creditos")
    .addEventListener("click", () => {

        mostrarModal(
            "Créditos",
            "Grand Theft Data VI — SQL Edition. " +
            "Recurso educativo del Máster de " +
            "Formación del Profesorado de la UNED. " +
            "Asignatura: Programación y Bases de Datos. " +
            "Módulo: 0484 Bases de datos — 1º DAM. " +
            "Proyecto educativo independiente y no oficial."
        );
    });

document.getElementById("btn-cerrar")
    .addEventListener("click", () => {

        modal.close();
    });

// ======================================
// LOCALIZACIONES DE VICE CITY
// ======================================

const localizaciones = {

    lucia: {

        nombre: "LUCIA'S CUSTOMS",
        etiqueta: "MISIÓN 01 · CREACIÓN DE BASES DE DATOS",
        titulo: "Los cimientos del imperio",

        descripcion:
            "¡Ey! Bienvenido a mi taller. Necesito que " +
            "organices los datos de mis clientes, vehículos " +
            "y reparaciones. Vamos a construir una base " +
            "de datos desde cero.",

        imagen: "assets/escenarios/03_taller_lucia.webp",
        avatar: "assets/avatares/FOTO_PERFIL_LUCIA.webp",

        dinero: 1000,
        xp: 300,
        retos: 4,

        mision: true
    },

    dante: {

        nombre: "DANTE MOTORS",
        etiqueta: "MISIÓN 02 · CONSULTAS SQL",
        titulo: "Vice City Intelligence",

        descripcion:
            "Bienvenido a Dante Motors. Tengo cientos " +
            "de vehículos y necesito conocer mejor mis " +
            "ventas, clientes y concesionarios. " +
            "Demuestra lo que sabes hacer con SQL.",

        imagen: "assets/escenarios/04_concesionario_dante.webp",
        avatar: "assets/avatares/FOTO_PERFIL_DANTE.webp",

        dinero: 2500,
        xp: 400,
        retos: 5,

        mision: true
    },

    victoria: {

        nombre: "VICTORIA ENTERPRISES",
        etiqueta: "MISIÓN 03 · MANIPULACIÓN DE DATOS",
        titulo: "Domina Vice City",

        descripcion:
            "He oído hablar de ti. Es hora de dar " +
            "el siguiente paso. Necesito a alguien " +
            "capaz de gestionar mis negocios y " +
            "mantener la integridad de mis datos.",

        imagen: "assets/escenarios/05_oficina_victoria.png",
        avatar: "assets/avatares/FOTO_PERFIL_VICTORIA.webp",

        dinero: 5000,
        xp: 800,
        retos: 5,

        mision: true
    },

    garaje: {

        nombre: "TU GARAJE",
        etiqueta: "INVENTARIO PERSONAL",
        titulo: "Tu colección empieza aquí",

        descripcion:
            "Todavía no tienes ningún vehículo. " +
            "Completa misiones y gana dinero para " +
            "construir tu propia colección.",

        imagen: "assets/escenarios/07_garaje_vacio.png",
        avatar: null,

        mision: false
    },

    mansion: {

        nombre: "VICE CITY MANSION",
        etiqueta: "RECOMPENSA FINAL",
        titulo: "El imperio es tuyo",

        descripcion:
            "Has demostrado que dominas las bases " +
            "de datos. Bienvenido a tu nueva mansión.",

        imagen: "assets/escenarios/08_mansion_final.png",
        avatar: null,

        mision: false
    }
};


// ======================================
// COMPROBAR DESBLOQUEOS
// ======================================

function destinoDisponible(destino) {

    if (!partida) return false;

    switch (destino) {

        case "aeropuerto":
        case "apartamento":
        case "garaje":
            return true;

        case "lucia":
            return partida.mensajeLuciaLeido;

        case "dante":
        case "victoria":
            return partida.misionesDesbloqueadas
                .includes(destino);

        case "mansion":
            return ["lucia", "dante", "victoria"]
                .every(mision =>
                    partida.misionesCompletadas
                        .includes(mision)
                );

        default:
            return false;
    }
}


// ======================================
// OBTENER MISIÓN ACTUAL
// ======================================

function obtenerMisionActiva() {

    if (!partida) return null;

    return ["lucia", "dante", "victoria"]
        .find(mision =>

            destinoDisponible(mision) &&

            !partida.misionesCompletadas
                .includes(mision)

        ) || null;
}


// ======================================
// ACTUALIZAR MARCADORES DEL MAPA
// ======================================

function actualizarMapa() {

    const activa = obtenerMisionActiva();

    document.querySelectorAll(".punto-mapa")
        .forEach(punto => {

            const destino = punto.dataset.destino;

            const disponible =
                destinoDisponible(destino);

            punto.classList.remove(
                "disponible",
                "bloqueado",
                "activo"
            );

            if (!disponible) {

                punto.classList.add("bloqueado");

            } else if (destino === activa) {

                punto.classList.add("activo");

            } else {

                punto.classList.add("disponible");
            }

            const nombre = punto.querySelector(
                ".nombre-punto"
            ).textContent;

            punto.setAttribute(
                "aria-label",
                nombre + (
                    !disponible
                        ? ", bloqueado"
                        : destino === activa
                            ? ", misión activa"
                            : ", disponible"
                )
            );
        });

    const titulo = document.getElementById(
        "mapa-mision-titulo"
    );

    const descripcion = document.getElementById(
        "mapa-mision-descripcion"
    );

    if (activa) {

        titulo.textContent =
            localizaciones[activa].titulo;

        descripcion.textContent =
            `Dirígete a ${localizaciones[activa].nombre}.`;

    } else if (destinoDisponible("mansion")) {

        titulo.textContent =
            "¡Imperio completado!";

        descripcion.textContent =
            "Tu mansión te está esperando.";

    } else {

        titulo.textContent =
            "Explora Vice City";

        descripcion.textContent =
            "Consulta tus mensajes para continuar.";
    }
}


// ======================================
// ABRIR UNA LOCALIZACIÓN
// ======================================

function abrirLocalizacion(destino) {

    if (!destinoDisponible(destino)) {

        const mensajes = {

            lucia:
                "Lee y acepta primero el mensaje de Lucía.",

            dante:
                "Completa la misión de Lucía para " +
                "desbloquear Dante Motors.",

            victoria:
                "Completa la misión de Dante para " +
                "desbloquear Victoria Enterprises.",

            gimnasio:
                "Completa la transacción del reto 5 de Victoria para desbloquear tu gimnasio.",

            mansion:
                "Completa las tres misiones principales " +
                "para conseguir tu mansión."
        };

        mostrarModal(
            "🔒 Localización bloqueada",
            mensajes[destino] ||
            "Esta localización aún no está disponible."
        );

        return;
    }

    if (destino === "aeropuerto" ||
        destino === "apartamento") {

        mostrarPantalla(destino);

        return;
    }

    const datos = localizaciones[destino];

    if (!datos) return;

    partida.destinoActual = destino;

    const pantalla = pantallas.localizacion;

    pantalla.style.backgroundImage = `
        linear-gradient(
            to top,
            rgba(10,4,20,0.65),
            transparent 70%
        ),
        url("${datos.imagen}")
    `;

    document.getElementById("localizacion-nombre")
        .textContent = datos.nombre;

    document.getElementById("localizacion-etiqueta")
        .textContent = datos.etiqueta;

    document.getElementById("localizacion-titulo")
        .textContent = datos.titulo;

    document.getElementById("localizacion-descripcion")
        .textContent = datos.descripcion;

    const avatar = document.getElementById(
        "localizacion-avatar"
    );

    avatar.hidden = !datos.avatar;

    if (datos.avatar) {

        avatar.src = datos.avatar;
    }

    const recompensa = document.getElementById(
        "localizacion-recompensa"
    );

    const btnMision = document.getElementById(
        "btn-iniciar-mision"
    );

    recompensa.hidden = !datos.mision;

    btnMision.hidden = !datos.mision;

    if (datos.mision) {

        recompensa.textContent =
            `${datos.retos} retos · ` +
            `$${datos.dinero.toLocaleString("es-ES")} · ` +
            `${datos.xp} XP`;

        btnMision.textContent =
            partida.misionesCompletadas.includes(destino)
                ? "REVISAR MISIÓN"
                : "INICIAR MISIÓN";
    }

    mostrarPantalla("localizacion");
}


// ======================================
// EVENTOS DEL MAPA
// ======================================

document.querySelectorAll(".punto-mapa")
    .forEach(punto => {

        punto.addEventListener("click", () => {

            abrirLocalizacion(punto.dataset.destino);
        });
    });

document.getElementById("btn-volver-mapa")
    .addEventListener("click", () => {

        mostrarPantalla("mapa");
    });

document.getElementById("btn-iniciar-mision")
    .addEventListener("click", async () => {

        if (!partida) return;

        const destino = partida.destinoActual;

        const misiones = [

            "lucia",

            "dante",

            "victoria"
        ];

        if (!misiones.includes(destino)) return;

        if (!destinoDisponible(destino)) return;

        if (Missions.registro[destino]) {

            Missions.abrir(destino);

        } else {

            await Terminal.abrir(destino);
        }
    });


// ======================================
// INICIALIZACIÓN
// ======================================

btnContinuar.disabled = !Progress.existePartida();

if (sessionStorage.getItem("gtd_nueva_partida") === "1") {

    sessionStorage.removeItem("gtd_nueva_partida");

    mostrarPantalla("aeropuerto");

} else {

    mostrarPantalla("inicio");
}
