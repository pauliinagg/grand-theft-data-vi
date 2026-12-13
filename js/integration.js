
const Integration = {

    claveAventura: GTD_CLAVE_AVENTURA,

    misionDirecta: new URLSearchParams(
        window.location.search
    ).get("mision"),

    misiones: {

        lucia: "Los cimientos del imperio",

        dante: "Vice City Intelligence",

        victoria: "Domina Vice City"
    },

    modoPractica: false,

    dialogo: null,

    inicializar() {

        this.modoPractica = Object.hasOwn(
            this.misiones,
            this.misionDirecta
        );

        if (this.modoPractica) {

            Progress.STORAGE_KEY =
                `${this.claveAventura}_practica_${this.misionDirecta}`;

            partida = Progress.cargar();

            if (partida) {

                partida.misionesDesbloqueadas = [
                    this.misionDirecta
                ];

                partida.mensajeLuciaLeido = true;
            }
        }

        this.crearDialogo();

        this.crearBotones();

        this.configurarInstrucciones();

        this.configurarCreditos();

        if (this.modoPractica) {

            this.configurarPractica();
        }

        this.actualizarMenu();
    },

    actualizarMenu() {

        document.getElementById(
            "btn-continuar"
        ).disabled = !Progress.existePartida();
    },

    crearDialogo() {

        this.dialogo = document.createElement("dialog");

        this.dialogo.id = "integration-dialog";

        this.dialogo.className = "integration-dialog";

        document.body.appendChild(this.dialogo);
    },

    mostrarDialogo(titulo, contenido) {

        this.dialogo.innerHTML = `

            <header class="integration-header">

                <div>

                    <small>GRAND THEFT DATA VI</small>

                    <h2>${titulo}</h2>

                </div>

                <button
                    id="integration-cerrar"
                    aria-label="Cerrar"
                    class="integration-close"
                >
                    ✕
                </button>

            </header>

            <div class="integration-body">

                ${contenido}

            </div>
        `;

        document.getElementById(
            "integration-cerrar"
        ).addEventListener("click", () => {

            this.dialogo.close();
        });

        if (!this.dialogo.open) {

            this.dialogo.showModal();
        }

        this.dialogo.scrollTop = 0;
    },

    crearBotones() {

        const referencia = document.getElementById(
            "btn-creditos"
        );

        const contenedor = document.createElement("div");

        contenedor.className = "integration-menu";

        contenedor.innerHTML = `

            <button
                id="integration-guardar"
                class="integration-menu-button"
            >
                💾 GESTIONAR PARTIDA
            </button>

            <button
                id="integration-misiones"
                class="integration-menu-button"
            >
                🎮 PRÁCTICA LIBRE
            </button>
        `;

        referencia.insertAdjacentElement(
            "afterend",
            contenedor
        );

        document.getElementById(
            "integration-guardar"
        ).addEventListener("click", () => {

            this.mostrarGuardado();
        });

        document.getElementById(
            "integration-misiones"
        ).addEventListener("click", () => {

            this.mostrarSelectorMisiones();
        });
    },

    mostrarSelectorMisiones() {

        this.mostrarDialogo(

            "Práctica libre",

            `

                <p class="integration-description">
                    Accede directamente a cualquiera de los
                    tres juegos educativos.
                    Tu aventura principal permanecerá intacta.
                </p>

                <div class="integration-missions">

                    <button
                        class="integration-mission"
                        data-practica="lucia"
                    >

                        <img
                            src="assets/avatares/FOTO_PERFIL_LUCIA.webp"
                            alt="Lucía"
                        >

                        <div>

                            <small>MISIÓN 01 · 4 RETOS</small>

                            <h3>Los cimientos del imperio</h3>

                            <p>
                                Diseño de bases de datos relacionales.
                            </p>

                        </div>

                        <span>›</span>

                    </button>

                    <button
                        class="integration-mission"
                        data-practica="dante"
                    >

                        <img
                            src="assets/avatares/FOTO_PERFIL_DANTE.webp"
                            alt="Dante"
                        >

                        <div>

                            <small>MISIÓN 02 · 5 RETOS</small>

                            <h3>Vice City Intelligence</h3>

                            <p>
                                Consultas SQL y análisis de información.
                            </p>

                        </div>

                        <span>›</span>

                    </button>

                    <button
                        class="integration-mission"
                        data-practica="victoria"
                    >

                        <img
                            src="assets/avatares/FOTO_PERFIL_VICTORIA.webp"
                            alt="Victoria"
                        >

                        <div>

                            <small>MISIÓN 03 · 5 RETOS</small>

                            <h3>Domina Vice City</h3>

                            <p>
                                Manipulación de datos y transacciones.
                            </p>

                        </div>

                        <span>›</span>

                    </button>

                </div>

                <button
                    id="integration-aventura"
                    class="integration-button"
                >
                    VOLVER A LA AVENTURA PRINCIPAL
                </button>
            `
        );

        this.dialogo
            .querySelectorAll("[data-practica]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    const url = new URL(
                        window.location.href
                    );

                    url.searchParams.set(
                        "mision",
                        boton.dataset.practica
                    );

                    window.location.href = url.href;
                });
            });

        document.getElementById(
            "integration-aventura"
        ).addEventListener("click", () => {

            this.volverAventura();
        });
    },

    volverAventura() {

        const url = new URL(window.location.href);

        url.searchParams.delete("mision");

        window.location.href = url.href;
    },

    configurarPractica() {

        const nombre = this.misiones[this.misionDirecta];

        const indicador = document.createElement("div");

        indicador.className = "integration-practice";

        indicador.innerHTML = `

            <div>

                <small>MODO PRÁCTICA</small>

                <strong>${nombre}</strong>

            </div>

            <button id="integration-salir-practica">

                VOLVER A AVENTURA

            </button>
        `;

        document.body.appendChild(indicador);

        document.body.classList.add(
            "modo-practica"
        );

        document.getElementById(
            "integration-salir-practica"
        ).addEventListener("click", () => {

            this.volverAventura();
        });

        const nuevo = document.getElementById(
            "btn-nueva-partida"
        );

        const continuar = document.getElementById(
            "btn-continuar"
        );

        nuevo.textContent = "INICIAR PRÁCTICA";

        continuar.textContent = "CONTINUAR PRÁCTICA";

        // Interceptamos únicamente los botones
        // cuando estamos en modo práctica.

        nuevo.addEventListener("click", evento => {

            evento.stopImmediatePropagation();

            this.iniciarPractica(true);

        }, true);

        continuar.addEventListener("click", evento => {

            evento.stopImmediatePropagation();

            this.iniciarPractica(false);

        }, true);

        // Limitar las localizaciones accesibles
        // a la misión seleccionada.

        const disponibleOriginal = destinoDisponible;

        destinoDisponible = destino => {

            if (["lucia", "dante", "victoria"].includes(
                destino
            )) {

                return destino === this.misionDirecta;
            }

            return disponibleOriginal(destino);
        };
    },

    async iniciarPractica(reiniciar) {

        if (reiniciar && Progress.existePartida()) {

            const confirmado = window.confirm(
                "¿Quieres reiniciar esta práctica? " +
                "Tu aventura principal no se modificará."
            );

            if (!confirmado) return;
        }

        try {

            if (reiniciar || !Progress.existePartida()) {

                await Database.cerrarTodas();

                // Recargar los estados temporales
                // si ya existía una práctica.

                if (Progress.existePartida()) {

                    Progress.eliminarPartida();

                    sessionStorage.setItem(
                        "gtd_iniciar_practica",
                        this.misionDirecta
                    );

                    window.location.reload();

                    return;
                }

                partida = Progress.crearPartida();

            } else {

                partida = Progress.cargar();
            }

            partida.misionesDesbloqueadas = [
                this.misionDirecta
            ];

            partida.mensajeLuciaLeido = true;

            Progress.guardar(partida);

            this.actualizarMenu();

            abrirLocalizacion(this.misionDirecta);

            // Abrir el mensaje antes de iniciar los retos.
            if (!partida.retosCompletados.length && !partida.introPracticaAceptada) {
                Phone.abrir();
                Phone.abrirApp("mensajes");
                Phone.contenido.querySelector(`[data-chat="${this.misionDirecta}"]`)?.click();
            }

        } catch (error) {

            console.error(error);

            mostrarModal(
                "Error",
                "No se ha podido iniciar la práctica."
            );
        }
    },

    mostrarGuardado() {

        const guardada = Progress.cargar();

        this.mostrarDialogo(

            "Gestionar partida",

            `

                <div class="integration-save-info">

                    <small>
                        ${
                            this.modoPractica
                                ? "PARTIDA DE PRÁCTICA"
                                : "AVENTURA PRINCIPAL"
                        }
                    </small>

                    <h3>
                        ${
                            guardada
                                ? "Partida guardada"
                                : "No hay partida guardada"
                        }
                    </h3>

                    ${
                        guardada

                            ? `
                                <p>
                                    ${guardada.xp} XP ·
                                    ${guardada.retosCompletados.length}
                                    retos completados
                                </p>

                                <p>
                                    Saldo:
                                    ${Economy.dinero(guardada.dinero)}
                                </p>
                            `

                            : ""
                    }

                </div>

                <p class="integration-description">
                    Tu progreso se guarda automáticamente
                    en este navegador. Puedes exportarlo
                    para conservar una copia o continuar
                    en otro dispositivo.
                </p>

                <button
                    id="integration-exportar"
                    class="integration-button"
                    ${guardada ? "" : "disabled"}
                >
                    ↓ EXPORTAR PARTIDA
                </button>

                <button
                    id="integration-importar"
                    class="integration-button integration-secondary"
                >
                    ↑ IMPORTAR PARTIDA
                </button>

                <input
                    type="file"
                    id="integration-archivo"
                    accept=".json,application/json"
                    hidden
                >

                <p class="integration-note">
                    Importar una partida sustituirá el progreso
                    guardado en la modalidad actual.
                    Conserva una copia antes de hacerlo.
                </p>

                <div
                    id="integration-feedback"
                    role="status"
                    class="integration-feedback"
                ></div>
            `
        );

        document.getElementById(
            "integration-exportar"
        ).addEventListener("click", () => {

            this.exportar();
        });

        const archivo = document.getElementById(
            "integration-archivo"
        );

        document.getElementById(
            "integration-importar"
        ).addEventListener("click", () => {

            archivo.click();
        });

        archivo.addEventListener("change", async () => {

            if (archivo.files[0]) {

                await this.importar(archivo.files[0]);

                archivo.value = "";
            }
        });
    },

    feedback(mensaje, error = false) {

        const elemento = document.getElementById(
            "integration-feedback"
        );

        if (!elemento) return;

        elemento.textContent = mensaje;

        elemento.classList.toggle(
            "integration-error",
            error
        );
    },

    exportar() {

        const guardada = Progress.cargar();

        if (!guardada) return;

        const copia = {

            formato: "GTD-VI",

            version: 1,

            modalidad: this.modoPractica
                ? this.misionDirecta
                : "aventura",

            fechaExportacion: new Date().toISOString(),

            partida: guardada
        };

        const blob = new Blob(

            [JSON.stringify(copia, null, 2)],

            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");

        enlace.href = url;

        enlace.download =
            `GTD_${copia.modalidad}_partida.json`;

        enlace.click();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

        this.feedback(
            "✓ Copia de seguridad generada."
        );
    },

    validarPartida(p) {

        if (
            !p ||
            typeof p !== "object" ||
            p.version !== 1
        ) {

            throw new Error(
                "Formato de partida no compatible."
            );
        }

        if (
            !Number.isSafeInteger(p.dinero) ||
            p.dinero < 0 ||
            p.dinero > 9000
        ) {

            throw new Error(
                "El saldo de la partida no es válido."
            );
        }

        const arrays = [

            "retosCompletados",

            "misionesCompletadas",

            "leccionesCompletadas",

            "insignias",

            "vehiculos",

            "propiedades",

            "misionesDesbloqueadas"
        ];

        for (const campo of arrays) {

            if (
                !Array.isArray(p[campo]) ||
                p[campo].length > 100 ||
                !p[campo].every(
                    valor => campo === "leccionesCompletadas"
                        ? Number.isInteger(valor) && valor >= 1 && valor <= 15
                        : typeof valor === "string"
                )
            ) {

                throw new Error(
                    `Campo de partida no válido: ${campo}`
                );
            }

            p[campo] = [...new Set(p[campo])];
        }

        const idsMisiones = [
            "lucia", "dante", "victoria"
        ];

        const idsRetos = [];

        let xpCalculada = 0;

        for (const id of idsMisiones) {

            const mision = Missions.registro[id];

            let anteriorCompletado = true;

            for (const reto of mision.retos) {

                const identificador =
                    `${id}-${reto.id}`;

                idsRetos.push(identificador);

                const completado =
                    p.retosCompletados.includes(
                        identificador
                    );

                if (
                    completado &&
                    !anteriorCompletado
                ) {

                    throw new Error(
                        "El orden de los retos no es válido."
                    );
                }

                if (completado) {

                    xpCalculada += reto.xp;
                }

                anteriorCompletado = completado;
            }

            if (
                p.misionesCompletadas.includes(id) &&
                !mision.retos.every(
                    r => p.retosCompletados.includes(
                        `${id}-${r.id}`
                    )
                )
            ) {

                throw new Error(
                    "Hay una misión marcada como completada " +
                    "sin haber superado todos sus retos."
                );
            }
        }

        if (!p.retosCompletados.every(
            id => idsRetos.includes(id)
        )) {

            throw new Error(
                "La partida contiene retos desconocidos."
            );
        }

        if (!p.misionesCompletadas.every(
            id => idsMisiones.includes(id)
        )) {

            throw new Error(
                "La partida contiene misiones desconocidas."
            );
        }

        if (p.xp !== xpCalculada) {

            throw new Error(
                "La experiencia no coincide con los retos."
            );
        }

        if (this.modoPractica) {

            if (
                !p.retosCompletados.every(
                    id => id.startsWith(
                        `${this.misionDirecta}-`
                    )
                ) ||
                !p.misionesCompletadas.every(
                    id => id === this.misionDirecta
                )
            ) {

                throw new Error(
                    "La partida pertenece a otra modalidad."
                );
            }

            p.misionesDesbloqueadas = [
                this.misionDirecta
            ];

            p.mensajeLuciaLeido = true;

        } else {

            p.misionesDesbloqueadas = ["lucia"];

            if (p.misionesCompletadas.includes("lucia")) {

                p.misionesDesbloqueadas.push("dante");
            }

            if (p.misionesCompletadas.includes("dante")) {

                p.misionesDesbloqueadas.push("victoria");
            }

            for (const id of idsMisiones) {

                if (
                    p.retosCompletados.some(
                        reto => reto.startsWith(`${id}-`)
                    ) &&
                    !p.misionesDesbloqueadas.includes(id)
                ) {

                    throw new Error(
                        "El orden de las misiones no es válido."
                    );
                }
            }

            p.mensajeLuciaLeido =
                p.mensajeLuciaLeido === true ||
                p.retosCompletados.length > 0;
        }

        const vehiculosPermitidos = Economy.catalogo
            .filter(p => p.categoria === "vehiculos")
            .map(p => p.id);

        const propiedadesPermitidas = [

            "apartamento_inicial",

            ...Economy.catalogo
                .filter(p => p.categoria === "propiedades")
                .map(p => p.id)
        ];

        if (
            !p.vehiculos.every(
                id => vehiculosPermitidos.includes(id)
            ) ||
            !p.propiedades.every(
                id => propiedadesPermitidas.includes(id)
            )
        ) {

            throw new Error(
                "La partida contiene compras desconocidas."
            );
        }

        const ingresos = 500 +

            p.misionesCompletadas.reduce(
                (total, id) =>
                    total + Economy.recompensas[id].dinero,
                0
            );

        const gastos = Economy.catalogo.reduce(
            (total, producto) => {

                return total + (

                    p[producto.categoria].includes(
                        producto.id
                    )

                        ? producto.precio

                        : 0
                );
            },
            0
        );

        if (p.dinero !== ingresos - gastos) {

            throw new Error(
                "El saldo no coincide con las compras " +
                "y recompensas registradas."
            );
        }

        if (!p.propiedades.includes(
            "apartamento_inicial"
        )) {

            p.propiedades.push(
                "apartamento_inicial"
            );
        }

        p.nivel = Progress.obtenerNivel(p.xp).numero;

        // Las insignias se recalculan a partir
        // de los retos realmente completados.

        p.insignias = Achievements.catalogo
            .filter(i => i.comprobar(p))
            .map(i => i.id);

        // Recuperar desde una pantalla segura.

        p.ubicacion = this.modoPractica
            ? "localizacion"
            : "apartamento";

        p.destinoActual = this.modoPractica
            ? this.misionDirecta
            : "apartamento";

        return p;
    },

    async importar(archivo) {

        try {

            if (archivo.size > 200000) {

                throw new Error(
                    "El archivo es demasiado grande."
                );
            }

            const datos = JSON.parse(
                await archivo.text()
            );

            const modalidad = this.modoPractica
                ? this.misionDirecta
                : "aventura";

            if (
                datos.formato === "GTD-VI" &&
                (
                    datos.version !== 1 ||
                    datos.modalidad !== modalidad
                )
            ) {

                throw new Error(
                    "La copia pertenece a otra modalidad " +
                    "o versión del juego."
                );
            }

            // También acepta nuestras copias
            // antiguas del objeto de progreso.

            const recuperada = this.validarPartida(

                datos.formato === "GTD-VI"

                    ? datos.partida

                    : datos
            );

            const confirmado = window.confirm(
                "¿Importar esta partida? " +
                "Se sustituirá el progreso actual."
            );

            if (!confirmado) return;

            await Database.cerrarTodas();

            Progress.guardar(recuperada);

            window.location.reload();

        } catch (error) {

            console.error(error);

            this.feedback(
                error.message ||
                "No se ha podido importar la partida.",
                true
            );
        }
    },

    configurarInstrucciones() {

        document.getElementById(
            "btn-instrucciones"
        ).addEventListener("click", evento => {

            evento.stopImmediatePropagation();

            this.mostrarDialogo(

                "Cómo jugar",

                `

                    <div class="integration-guide">

                        <h3>01 · TU OBJETIVO</h3>

                        <p>
                            Construye tu imperio en Vice City
                            utilizando tus conocimientos
                            sobre bases de datos y SQL.
                        </p>

                        <h3>02 · ELIGE TU MODALIDAD</h3>

                        <p>
                            En la aventura completa comenzarás
                            con $500 y desbloquearás las misiones
                            progresivamente.
                        </p>

                        <p>
                            En práctica libre podrás acceder
                            directamente a cualquiera de
                            los tres juegos educativos.
                        </p>

                        <h3>03 · COMPLETA LAS MISIONES</h3>

                        <div class="integration-guide-mission">

                            <strong>Lucía · 4 retos</strong>

                            <p>
                                Tablas, tipos de datos,
                                claves, relaciones y CREATE TABLE.
                            </p>

                        </div>

                        <div class="integration-guide-mission">

                            <strong>Dante · 5 retos</strong>

                            <p>
                                SELECT, filtros, ordenación,
                                JOIN y funciones de agregación.
                            </p>

                        </div>

                        <div class="integration-guide-mission">

                            <strong>Victoria · 5 retos</strong>

                            <p>
                                INSERT, UPDATE, DELETE,
                                integridad y transacciones.
                            </p>

                        </div>

                        <h3>04 · UTILIZA LA TERMINAL SQL</h3>

                        <p>
                            Escribe tus instrucciones,
                            ejecútalas, comprueba los resultados
                            y valida cada reto.
                        </p>

                        <p>
                            Puedes consultar la estructura
                            de las tablas, solicitar pistas
                            y revisar SQLpedia.
                            Los errores forman parte del aprendizaje.
                        </p>

                        <h3>05 · UTILIZA TU TELÉFONO</h3>

                        <p>
                            Consulta mensajes, banco, GPS,
                            SQLpedia, garaje, perfil,
                            Lifestyle y Mi imperio.
                        </p>

                        <h3>06 · CONSIGUE RECOMPENSAS</h3>

                        <p>
                            Gana experiencia, dinero e insignias.
                            Compra vehículos y propiedades.
                            Completa las tres misiones en la aventura
                            para desbloquear la mansión y el diploma.
                        </p>

                        <h3>07 · GUARDA TU PROGRESO</h3>

                        <p>
                            El juego guarda automáticamente
                            tu progreso en el navegador.
                            Utiliza Gestionar partida para
                            exportar o importar una copia.
                        </p>

                        <div class="integration-note">

                            Recurso educativo para el módulo
                            0484 Bases de datos de 1.º DAM.
                            No es necesario registrarse.

                        </div>

                    </div>
                `
            );

        }, true);
    },

    configurarCreditos() {

        document.getElementById(
            "btn-creditos"
        ).addEventListener("click", evento => {

            evento.stopImmediatePropagation();

            this.mostrarDialogo(

                "Créditos",

                `

                    <div class="integration-credits">

                        <h2>GRAND THEFT DATA VI</h2>

                        <small>SQL EDITION</small>

                        <p>
                            Controla los datos.
                            Domina la ciudad.
                        </p>

                        <hr>

                        <h3>PROYECTO EDUCATIVO</h3>

                        <p>
                            Máster Universitario en Formación
                            del Profesorado · UNED
                        </p>

                        <p>
                            Asignatura:
                            Programación y Bases de Datos.
                        </p>

                        <p>
                            Actividad final · Curso 2026/2027.
                        </p>

                        <h3>DESTINATARIOS</h3>

                        <p>
                            1.º de Desarrollo de Aplicaciones
                            Multiplataforma.
                            Módulo 0484 Bases de datos.
                        </p>

                        <h3>DISEÑO Y DESARROLLO</h3>

                        <p>Paula Girones Gracia</p>

                        <h3>TECNOLOGÍAS</h3>

                        <p>
                            HTML5 · CSS3 · JavaScript ·
                            SQLite · SQL.js · WebAssembly ·
                            localStorage
                        </p>

                        <h3>RECURSOS GRÁFICOS</h3>

                        <p>
                            Imágenes generadas mediante
                            inteligencia artificial para
                            este proyecto educativo.
                        </p>

                        <h3>ASISTENCIA AL DESARROLLO</h3>

                        <p>
                            ChatGPT como herramienta de apoyo
                            en el diseño, la programación
                            y la creación de recursos.
                        </p>

                        <div class="integration-note">

                            Proyecto educativo independiente,
                            inspirado en la estética de Vice City.
                            No está afiliado a Rockstar Games
                            ni constituye un producto oficial
                            de Grand Theft Auto.

                        </div>

                    </div>
                `
            );

        }, true);
    }
};


// ==========================================
// INICIALIZACION
// ==========================================

Integration.inicializar();


// Recuperar una práctica después de reiniciarla.

if (
    Integration.modoPractica &&
    sessionStorage.getItem("gtd_iniciar_practica") ===
        Integration.misionDirecta
) {

    sessionStorage.removeItem(
        "gtd_iniciar_practica"
    );

    Integration.iniciarPractica(false);
}
