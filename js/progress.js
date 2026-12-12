
// ======================================
// GRAND THEFT DATA VI
// Sistema de progreso del jugador
// ======================================

const Progress = {

    STORAGE_KEY: "gtd_vi_partida_v1",

    crearPartida() {

        const partida = {
            version: 1,
            dinero: 500,
            xp: 0,
            nivel: 1,
            ubicacion: "aeropuerto",

            retosCompletados: [],
            misionesCompletadas: [],
            leccionesCompletadas: [],
            insignias: [],
            vehiculos: [],
            propiedades: ["apartamento_inicial"],
            misionesDesbloqueadas: ["lucia"],

            mensajeLuciaLeido: false,

            fechaInicio: new Date().toISOString()
        };

        this.guardar(partida);

        return partida;
    },

    guardar(partida) {

        localStorage.setItem(
            this.STORAGE_KEY,
            JSON.stringify(partida)
        );
    },

    cargar() {

        try {

            const datos = localStorage.getItem(
                this.STORAGE_KEY
            );

            if (!datos) return null;

            const partida = JSON.parse(datos);

            if (!partida || partida.version !== 1) {
                return null;
            }

            return partida;

        } catch (error) {

            console.error(
                "Error al cargar la partida:",
                error
            );

            return null;
        }
    },

    existePartida() {
        return this.cargar() !== null;
    },

    eliminarPartida() {
        localStorage.removeItem(this.STORAGE_KEY);
    },

    obtenerNivel(xp) {

        if (xp >= 1500) {
            return {
                numero: 5,
                nombre: "Magnate de Vice City"
            };
        }

        if (xp >= 1200) {
            return {
                numero: 4,
                nombre: "Administrador de datos"
            };
        }

        if (xp >= 700) {
            return {
                numero: 3,
                nombre: "Especialista SQL"
            };
        }

        if (xp >= 300) {
            return {
                numero: 2,
                nombre: "Técnico de datos"
            };
        }

        return {
            numero: 1,
            nombre: "Recién llegado"
        };
    }
};

// ==========================================
// ALMACENAMIENTO INDEPENDIENTE POR MODALIDAD
// ==========================================

const GTD_CLAVE_AVENTURA = Progress.STORAGE_KEY;

const GTD_MISION_URL = new URLSearchParams(
    window.location.search
).get("mision");

if (
    ["lucia", "dante", "victoria"].includes(
        GTD_MISION_URL
    )
) {

    Progress.STORAGE_KEY =
        `${GTD_CLAVE_AVENTURA}_practica_${GTD_MISION_URL}`;
}