
// ==========================================
// GRAND THEFT DATA VI
// MOTOR GENERAL DE MISIONES
// ==========================================

const Missions = {

    dialogo: document.getElementById("pantalla-mision"),

    contenido: document.getElementById("mision-contenido"),

    feedback: document.getElementById("mision-feedback"),

    registro: {},

    misionActual: null,

    retoActual: null,


    // ======================================
    // REGISTRAR UNA MISION
    // ======================================

    registrar(mision) {

        this.registro[mision.id] = mision;
    },


    // ======================================
    // OBTENER RETOS COMPLETADOS
    // ======================================

    estaCompletado(mision, reto) {

        return partida.retosCompletados.includes(
            `${mision}-${reto}`
        );
    },


    // ======================================
    // COMPROBAR DISPONIBILIDAD
    // ======================================

    retoDisponible(mision, indice) {

        if (indice === 0) return true;

        const anterior = mision.retos[indice - 1];

        return this.estaCompletado(
            mision.id,
            anterior.id
        );
    },


    // ======================================
    // ABRIR MISION
    // ======================================

    abrir(id) {

        if (!partida) return;

        if (!destinoDisponible(id)) return;

        const mision = this.registro[id];

        if (!mision) {

            mostrarModal(
                "MISIÓN EN DESARROLLO",
                "Esta misión todavía no está disponible."
            );

            return;
        }

        this.misionActual = mision;

        this.dialogo.style.setProperty(
            "--mision-color",
            mision.color
        );

        const avatar = document.getElementById(
            "mision-avatar"
        );

        avatar.src = mision.avatar;

        avatar.alt = mision.personaje;

        document.getElementById(
            "mision-empresa"
        ).textContent = mision.empresa;

        document.getElementById(
            "mision-titulo"
        ).textContent = mision.titulo;

        document.getElementById(
            "mision-subtitulo"
        ).textContent = mision.subtitulo;

        if (!this.dialogo.open) {

            this.dialogo.showModal();
        }

        this.actualizarProgreso();

        this.mostrarIntroduccion();
    },


    // ======================================
    // INTRODUCCION
    // ======================================

    mostrarIntroduccion() {

        const mision = this.misionActual;

        this.retoActual = null;

        this.ocultarFeedback();

        this.contenido.innerHTML = `

            <span class="mision-etiqueta">

                NUEVO ENCARGO

            </span>

            <h3>${mision.titulo}</h3>

            <p class="mision-descripcion">

                ${mision.descripcion}

            </p>

            <div class="mision-dialogo">

                <img src="${mision.avatar}"
                     alt="${mision.personaje}">

                <div>

                    <strong>${mision.personaje}</strong>

                    <p>${mision.mensaje}</p>

                </div>

            </div>

            <div class="mision-dialogo">

                <div>

                    <strong>OBJETIVOS DEL ENCARGO</strong>

                    <p>${mision.objetivos.join("<br>")}</p>

                    <p>

                        💵 $${mision.dinero.toLocaleString("es-ES")}

                        · ⭐ ${mision.xp} XP

                    </p>

                </div>

            </div>

            <button id="mision-comenzar"
                    class="mision-boton principal-mision">

                COMENZAR / CONTINUAR MISIÓN →

            </button>

        `;

        document.getElementById(
            "mision-comenzar"
        ).addEventListener("click", () => {

            const siguiente = mision.retos.find(

                reto => !this.estaCompletado(
                    mision.id,
                    reto.id
                )
            );

            if (siguiente) {

                this.mostrarReto(siguiente.id);

            } else {

                this.mostrarFinal();
            }
        });

        this.actualizarProgreso();

        this.contenido.scrollTop = 0;
    },


    // ======================================
    // MOSTRAR RETO
    // ======================================

    mostrarReto(id) {

        const mision = this.misionActual;

        const indice = mision.retos.findIndex(
            reto => reto.id === id
        );

        if (indice === -1) return;

        if (!this.retoDisponible(mision, indice)) {

            return;
        }

        const reto = mision.retos[indice];

        this.retoActual = reto;

        this.ocultarFeedback();

        this.actualizarProgreso();

        if (typeof reto.render === "function") {

            reto.render();

        } else {

            this.contenido.innerHTML = `

                <span class="mision-etiqueta">

                    RETO ${indice + 1}

                </span>

                <h3>${reto.titulo}</h3>

                <p class="mision-descripcion">

                    Este reto todavía está en desarrollo.

                </p>

            `;
        }

        this.contenido.scrollTop = 0;
    },


    // ======================================
    // ACTUALIZAR PROGRESO
    // ======================================

    actualizarProgreso() {

        const mision = this.misionActual;

        const completados = mision.retos.filter(

            reto => this.estaCompletado(
                mision.id,
                reto.id
            )
        );

        const xp = completados.reduce(

            (total, reto) => total + reto.xp,

            0
        );

        document.getElementById(
            "mision-progreso-texto"
        ).textContent =

            `${completados.length}/${mision.retos.length} retos`;

        document.getElementById(
            "mision-xp"
        ).textContent = `${xp}/${mision.xp} XP`;

        document.getElementById(
            "mision-barra-relleno"
        ).style.width =

            `${completados.length / mision.retos.length * 100}%`;

        const nav = document.getElementById(
            "mision-retos-nav"
        );

        nav.innerHTML = "";

        mision.retos.forEach((reto, indice) => {

            const boton = document.createElement("button");

            const completado = this.estaCompletado(
                mision.id,
                reto.id
            );

            boton.className = "mision-reto-nav";

            boton.textContent =

                `${completado ? "✓" : "0" + (indice + 1)} ` +

                reto.nombreCorto;

            boton.disabled = !this.retoDisponible(
                mision,
                indice
            );

            boton.classList.toggle(
                "completado",
                completado
            );

            boton.classList.toggle(
                "activo",
                this.retoActual?.id === reto.id
            );

            boton.addEventListener("click", () => {

                this.mostrarReto(reto.id);
            });

            nav.appendChild(boton);
        });
    },


    // ======================================
    // FEEDBACK
    // ======================================

    mostrarFeedback(mensaje, tipo = "") {

        this.feedback.className = "mision-feedback";

        if (tipo) {

            this.feedback.classList.add(tipo);
        }

        this.feedback.textContent = mensaje;

        this.feedback.hidden = false;
    },


    ocultarFeedback() {

        this.feedback.hidden = true;

        this.feedback.textContent = "";
    },


    // ======================================
    // COMPLETAR RETO
    // ======================================

    completarReto() {

        const mision = this.misionActual;

        const reto = this.retoActual;

        if (!mision || !reto) return;

        const identificador = `${mision.id}-${reto.id}`;

        if (!partida.retosCompletados.includes(
            identificador
        )) {

            partida.retosCompletados.push(
                identificador
            );

            partida.xp += reto.xp;

            partida.nivel = Progress.obtenerNivel(
                partida.xp
            ).numero;

            Progress.guardar(partida);

            actualizarHUD();

            this.mostrarFeedback(

                `¡Reto superado! +${reto.xp} XP.`,

                "exito"
            );

        } else {

            this.mostrarFeedback(

                "Reto superado. Ya habías obtenido su recompensa.",

                "exito"
            );
        }

        this.actualizarProgreso();

        const indice = mision.retos.findIndex(
            r => r.id === reto.id
        );

        const siguiente = mision.retos[indice + 1];

        document.getElementById(
            "mision-siguiente"
        )?.remove();

        const boton = document.createElement("button");

        boton.id = "mision-siguiente";

        boton.className =
            "mision-boton principal-mision";

        boton.textContent = siguiente

            ? "SIGUIENTE RETO →"

            : "FINALIZAR MISIÓN →";

        boton.addEventListener("click", () => {

            if (siguiente) {

                this.mostrarReto(siguiente.id);

            } else {

                this.mostrarFinal();
            }
        });

        this.contenido.appendChild(boton);

        boton.scrollIntoView({
            block: "nearest"
        });
    },


    // ======================================
    // FINALIZAR MISION
    // ======================================

    mostrarFinal() {

        const mision = this.misionActual;

        const todosCompletados = mision.retos.every(

            reto => this.estaCompletado(
                mision.id,
                reto.id
            )
        );

        if (!todosCompletados) return;

        if (!partida.misionesCompletadas.includes(
            mision.id
        )) {

            partida.misionesCompletadas.push(
                mision.id
            );

            partida.dinero += mision.dinero;

            if (

                mision.siguiente &&

                !partida.misionesDesbloqueadas.includes(
                    mision.siguiente
                )

            ) {

                partida.misionesDesbloqueadas.push(
                    mision.siguiente
                );
            }

            Progress.guardar(partida);

            actualizarHUD();
        }

        this.retoActual = null;

        this.ocultarFeedback();

        this.contenido.innerHTML = `

            <span class="mision-etiqueta">

                ENCARGO COMPLETADO

            </span>

            <h3>🏆 ¡MISIÓN SUPERADA!</h3>

            <div class="mision-dialogo">

                <img src="${mision.avatar}"
                     alt="${mision.personaje}">

                <div>

                    <strong>${mision.personaje}</strong>

                    <p>${mision.mensajeFinal}</p>

                </div>

            </div>

            <div class="mision-dialogo">

                <div>

                    <strong>RECOMPENSAS OBTENIDAS</strong>

                    <h3>

                        $${mision.dinero.toLocaleString("es-ES")}

                    </h3>

                    <p>⭐ ${mision.xp} XP</p>

                    <p>Todos los retos completados.</p>

                </div>

            </div>

            <button id="mision-final-mapa"
                    class="mision-boton principal-mision">

                VOLVER A VICE CITY →

            </button>

        `;

        document.getElementById(
            "mision-final-mapa"
        ).addEventListener("click", () => {

            this.cerrar();

            mostrarPantalla("mapa");
        });

        this.actualizarProgreso();
    },


    // ======================================
    // CERRAR
    // ======================================

    cerrar() {

        this.dialogo.close();
    }
};


// ==========================================
// EVENTOS GENERALES
// ==========================================

document.getElementById("mision-salir")
    .addEventListener("click", () => {

        Missions.cerrar();
    });

document.getElementById("mision-ayuda")
    .addEventListener("click", () => {

        Phone.abrir();

        Phone.abrirApp("sqlpedia");
    });

Missions.dialogo.addEventListener(
    "cancel",
    evento => {

        evento.preventDefault();

        Missions.cerrar();
    }
);
