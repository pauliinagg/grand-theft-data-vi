
// ======================================
// GRAND THEFT DATA VI
// TELÉFONO MÓVIL
// ======================================

const Phone = {

    dialogo: document.getElementById("telefono"),

    home: document.getElementById("telefono-home"),

    app: document.getElementById("telefono-app"),

    titulo: document.getElementById(
        "telefono-app-titulo"
    ),

    contenido: document.getElementById(
        "telefono-app-contenido"
    ),

    aplicacionActual: null,


    // ABRIR TELÉFONO

    abrir() {

        if (!partida) return;

        document.getElementById("telefono-hora")
            .textContent = new Date().toLocaleTimeString(
                "es-ES",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );

        this.mostrarInicio();

        if (!this.dialogo.open) {
            this.dialogo.showModal();
        }
    },


    // CERRAR TELÉFONO

    cerrar() {

        this.dialogo.close();
    },


    // ESCRITORIO

    mostrarInicio() {

        this.aplicacionActual = null;

        this.home.hidden = false;
        this.app.hidden = true;
    },


    // ABRIR APLICACIÓN

    abrirApp(nombre) {

        this.aplicacionActual = nombre;

        this.home.hidden = true;
        this.app.hidden = false;

        const aplicaciones = {

            mensajes: "Mensajes",
            banco: "Maze Data Bank",
            gps: "GPS · Vice City",
            sqlpedia: "SQLpedia",
            garaje: "Mi garaje",
            perfil: "Mi perfil"
        };

        this.titulo.textContent =
            aplicaciones[nombre] || "Aplicación";

        switch (nombre) {

            case "mensajes":
                this.mostrarMensajes();
                break;

            case "banco":
                this.mostrarBanco();
                break;

            case "gps":
                this.mostrarGPS();
                break;

            case "sqlpedia":
                this.mostrarSQLpedia();
                break;

            case "garaje":
                this.mostrarGaraje();
                break;

            case "perfil":
                this.mostrarPerfil();
                break;
        }

        this.dialogo.scrollTop = 0;
    },


    // ==================================
    // MENSAJES
    // ==================================

    mostrarMensajes() {

        const contactos = [

            {
                id: "lucia",
                nombre: "Lucía",
                empresa: "Lucia's Customs",
                avatar: "FOTO_PERFIL_LUCIA.webp",
                mensaje:
                    "Necesito tu ayuda con los datos " +
                    "de mi taller.",
                disponible: true
            },

            {
                id: "dante",
                nombre: "Dante",
                empresa: "Dante Motors",
                avatar: "FOTO_PERFIL_DANTE.webp",
                mensaje:
                    "Tengo una propuesta de trabajo " +
                    "para ti.",
                disponible:
                    destinoDisponible("dante")
            },

            {
                id: "victoria",
                nombre: "Victoria",
                empresa: "Victoria Enterprises",
                avatar: "FOTO_PERFIL_VICTORIA.webp",
                mensaje:
                    "Es hora de dar el siguiente paso.",
                disponible:
                    destinoDisponible("victoria")
            }
        ];

        this.contenido.innerHTML = contactos.map(c => `

            <div class="phone-card
                ${c.disponible ? "" : "phone-bloqueado"}">

                <div class="phone-contacto">

                    <img
                        src="assets/avatares/${c.avatar}"
                        alt="${c.nombre}">

                    <div>

                        <strong>${c.nombre}</strong>

                        <br>

                        <small>${c.empresa}</small>

                    </div>

                </div>

                <p>
                    ${c.disponible
                        ? c.mensaje
                        : "🔒 Contacto bloqueado"}
                </p>

                ${c.disponible ? `

                    <button class="phone-accion"
                            data-contacto="${c.id}">

                        ABRIR CONVERSACIÓN

                    </button>

                ` : ""}

            </div>

        `).join("");

        this.contenido
            .querySelectorAll("[data-contacto]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    const contacto =
                        boton.dataset.contacto;

                    this.cerrar();

                    if (contacto === "lucia") {

                        mensajeLucia.showModal();

                    } else {

                        abrirLocalizacion(contacto);
                    }
                });
            });
    },


    // ==================================
    // BANCO
    // ==================================

    mostrarBanco() {

        const saldo = Number(partida.dinero)
            .toLocaleString("es-ES", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        this.contenido.innerHTML = `

            <div class="phone-saldo">

                <small>MAZE DATA BANK</small>

                <p>Saldo disponible</p>

                <strong>$${saldo}</strong>

                <small>Cuenta personal · Vice City</small>

            </div>

            <h3>Movimientos</h3>

            <div class="phone-fila">

                <span>Capital inicial</span>

                <strong style="color:#00ff9d">
                    +$500
                </strong>

            </div>

            <p>
                Las recompensas obtenidas al completar
                los retos se añadirán a tu saldo.
            </p>

        `;
    },


    // ==================================
    // GPS
    // ==================================

    mostrarGPS() {

        const destinos = [

            ["aeropuerto", "✈️ Aeropuerto"],
            ["apartamento", "🏠 Apartamento"],
            ["lucia", "🔧 Lucia's Customs"],
            ["dante", "🏎️ Dante Motors"],
            ["victoria", "💎 Victoria Enterprises"],
            ["garaje", "🚘 Mi garaje"],
            ["mansion", "🏰 Mi mansión"]
        ];

        this.contenido.innerHTML = `

            <p>Selecciona tu destino.</p>

            ${destinos.map(([id, nombre]) => `

                <button class="phone-accion
                    ${destinoDisponible(id)
                        ? ""
                        : "phone-bloqueado"}"

                    data-gps="${id}">

                    ${nombre}

                    ${destinoDisponible(id)
                        ? " →"
                        : " 🔒"}

                </button>

            `).join("")}

            <button id="phone-abrir-mapa"
                    class="phone-accion">

                VER MAPA COMPLETO

            </button>

        `;

        this.contenido
            .querySelectorAll("[data-gps]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.cerrar();

                    abrirLocalizacion(
                        boton.dataset.gps
                    );
                });
            });

        document.getElementById("phone-abrir-mapa")
            .addEventListener("click", () => {

                this.cerrar();

                mostrarPantalla("mapa");
            });
    },


    // ==================================
    // SQLPEDIA
    // ==================================

    mostrarSQLpedia() {

         SQLpedia.mostrarInicio();

    },


    // ==================================
    // GARAJE
    // ==================================

    mostrarGaraje() {

        const cantidad = partida.vehiculos.length;

        this.contenido.innerHTML = `

            <img
                src="assets/escenarios/${
                    cantidad === 0
                        ? "07_garaje_vacio.png"
                        : "06_garaje_jugador.png"
                }"

                alt="Garaje del jugador"

                style="
                    width:100%;
                    border-radius:10px;
                ">

            <div class="phone-card">

                <h3>Mi colección</h3>

                <p>${cantidad} vehículos en propiedad</p>

                <p>
                    ${cantidad === 0
                        ? "Todavía no tienes vehículos. " +
                          "Completa misiones para conseguirlos."
                        : "Tu colección está creciendo."}
                </p>

            </div>

            <button id="phone-ir-garaje"
                    class="phone-accion">

                IR AL GARAJE

            </button>

        `;

        document.getElementById("phone-ir-garaje")
            .addEventListener("click", () => {

                this.cerrar();

                abrirLocalizacion("garaje");
            });
    },


    // ==================================
    // PERFIL
    // ==================================

    mostrarPerfil() {

        const nivel = Progress.obtenerNivel(
            partida.xp
        );

        const estadisticas = [

            ["Nivel", nivel.numero],
            ["Experiencia", `${partida.xp} XP`],

            [
                "Misiones completadas",
                `${partida.misionesCompletadas.length}/3`
            ],

            [
                "Retos superados",
                `${partida.retosCompletados.length}/14`
            ],

            [
                "Lecciones",
                `${partida.leccionesCompletadas.length}/15`
            ],

            [
                "Insignias",
                `${partida.insignias.length}/6`
            ],

            [
                "Vehículos",
                partida.vehiculos.length
            ],

            [
                "Propiedades",
                partida.propiedades.length
            ]
        ];

        this.contenido.innerHTML = `

            <div class="phone-card"
                 style="text-align:center">

                <div style="font-size:45px">
                    👤
                </div>

                <small>NIVEL ${nivel.numero}</small>

                <h3>${nivel.nombre}</h3>

            </div>

            ${estadisticas.map(([nombre, valor]) => `

                <div class="phone-fila">

                    <span>${nombre}</span>

                    <strong>${valor}</strong>

                </div>

            `).join("")}

        `;
    }
};


// ======================================
// EVENTOS DEL TELÉFONO
// ======================================

document.getElementById("btn-telefono")
    .addEventListener("click", () => {

        Phone.abrir();
    });

document.getElementById("telefono-cerrar")
    .addEventListener("click", () => {

        Phone.cerrar();
    });

document.getElementById("telefono-inicio")
    .addEventListener("click", () => {

        Phone.mostrarInicio();
    });

document.getElementById("telefono-atras")
    .addEventListener("click", () => {

        if (Phone.aplicacionActual === "sqlpedia") {
            const volver = Phone.contenido.querySelector("#sqlpedia-volver-unidad, #sqlpedia-volver-inicio");
            if (volver) { volver.click(); return; }
        }
        Phone.mostrarInicio();
    });

document.querySelectorAll("[data-app]")
    .forEach(boton => {

        boton.addEventListener("click", () => {

            Phone.abrirApp(boton.dataset.app);
        });
    });
