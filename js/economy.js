
const Economy = {

    catalogo: [

        {
            id: "kawasaki",
            nombre: "Kawasaki Ninja",
            categoria: "vehiculos",
            etiqueta: "MOTOCICLETA",
            precio: 750,
            imagen: "assets/vehiculos/kawasaki.png",
            descripcion: "Recorre Vice City sobre dos ruedas."
        },

        {
            id: "lamborghini",
            nombre: "Lamborghini Aventador",
            categoria: "vehiculos",
            etiqueta: "SUPERDEPORTIVO",
            precio: 2500,
            imagen: "assets/vehiculos/lamborghini.png",
            descripcion: "Velocidad, lujo y exclusividad."
        },

        {
            id: "apartamento_lujo",
            nombre: "Luxury Penthouse",
            categoria: "propiedades",
            etiqueta: "INMOBILIARIA",
            precio: 4000,
            imagen: "assets/propiedades/luxury_penthouse.png",
            descripcion: "Una nueva vida en las alturas de Vice City."
        },

        {
            id: "mansion",
            nombre: "Vice City Mansion",
            categoria: "propiedades",
            etiqueta: "RECOMPENSA LEGENDARIA",
            precio: 0,
            imagen: "assets/escenarios/08_mansion_final.png",
            descripcion: "La recompensa definitiva del magnate de los datos."
        }
    ],

    recompensas: {

        lucia: {
            nombre: "Lucia's Customs",
            dinero: 1000
        },

        dante: {
            nombre: "Dante Motors",
            dinero: 2500
        },

        victoria: {
            nombre: "Victoria Enterprises",
            dinero: 5000
        }
    },

    dinero(valor) {

        return "$" + Number(valor).toLocaleString("es-ES");
    },

    escapar(valor) {

        return String(valor ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");
    },

    imperioCompletado() {

        return ["lucia", "dante", "victoria"].every(
            id => partida.misionesCompletadas.includes(id)
        );
    },

    posee(producto) {

        if (producto.id === "mansion") {

            return this.imperioCompletado();
        }

        return partida[producto.categoria].includes(
            producto.id
        );
    },

    comprar(id) {

        if (!partida) return;

        const producto = this.catalogo.find(
            item => item.id === id
        );

        if (!producto || producto.id === "mansion") return;

        if (this.posee(producto)) {

            this.mostrarAviso(
                "Ya tienes este artículo en tu patrimonio."
            );

            return;
        }

        if (partida.dinero < producto.precio) {

            this.mostrarAviso(
                "Saldo insuficiente. Completa más misiones."
            );

            return;
        }

        const confirmado = window.confirm(
            `¿Comprar ${producto.nombre} por ${
                this.dinero(producto.precio)
            }?`
        );

        if (!confirmado) return;

        const saldoAnterior = partida.dinero;

        partida.dinero -= producto.precio;

        partida[producto.categoria].push(producto.id);

        try {

            Progress.guardar(partida);

        } catch (error) {

            partida.dinero = saldoAnterior;

            partida[producto.categoria] =
                partida[producto.categoria].filter(
                    item => item !== producto.id
                );

            this.mostrarAviso(
                "No se ha podido guardar la compra."
            );

            return;
        }

        actualizarHUD();

        this.mostrarTienda();

        this.mostrarAviso(
            `✓ ${producto.nombre} adquirido correctamente.`
        );
    },

    mostrarAviso(mensaje) {

        const aviso = document.getElementById(
            "economy-aviso"
        );

        if (aviso) aviso.textContent = mensaje;
    },

    imagen(src, nombre) {

        return `
            <img
                class="economy-imagen"
                src="${this.escapar(src)}"
                alt="${this.escapar(nombre)}"
                loading="lazy"
                onerror="this.hidden=true"
            >
        `;
    },

    tarjetaProducto(producto) {

        const adquirido = this.posee(producto);

        const mansion = producto.id === "mansion";

        const saldoSuficiente =
            partida.dinero >= producto.precio;

        let textoBoton = "COMPRAR";

        if (adquirido) {

            textoBoton = "✓ EN PROPIEDAD";

        } else if (mansion) {

            textoBoton = "🔒 COMPLETA LAS MISIONES";

        } else if (!saldoSuficiente) {

            textoBoton = "SALDO INSUFICIENTE";
        }

        return `
            <article class="economy-producto">

                ${this.imagen(
                    producto.imagen,
                    producto.nombre
                )}

                <div class="economy-producto-info">

                    <small class="economy-etiqueta">
                        ${producto.etiqueta}
                    </small>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <strong class="economy-precio">
                        ${
                            mansion
                                ? "RECOMPENSA EXCLUSIVA"
                                : this.dinero(producto.precio)
                        }
                    </strong>

                    <button
                        class="economy-boton"
                        data-comprar="${producto.id}"
                        ${
                            adquirido ||
                            mansion ||
                            !saldoSuficiente
                                ? "disabled"
                                : ""
                        }
                    >
                        ${textoBoton}
                    </button>

                </div>

            </article>
        `;
    },

    mostrarTienda() {

        Phone.contenido.innerHTML = `

            <div class="economy">

                <header class="economy-cabecera">

                    <small>VICE CITY</small>

                    <h2>LIFESTYLE</h2>

                    <p>El éxito tiene sus recompensas.</p>

                    <div class="economy-saldo">

                        <span>Saldo disponible</span>

                        <strong>
                            ${this.dinero(partida.dinero)}
                        </strong>

                    </div>

                </header>

                <div id="economy-aviso"
                     class="economy-aviso"
                     role="status">
                </div>

                <h3 class="economy-seccion">
                    VEHÍCULOS
                </h3>

                <div class="economy-grid">

                    ${this.catalogo
                        .filter(
                            p => p.categoria === "vehiculos"
                        )
                        .map(p => this.tarjetaProducto(p))
                        .join("")}

                </div>

                <h3 class="economy-seccion">
                    PROPIEDADES
                </h3>

                <div class="economy-grid">

                    ${this.catalogo
                        .filter(
                            p => p.categoria === "propiedades"
                        )
                        .map(p => this.tarjetaProducto(p))
                        .join("")}

                </div>

            </div>
        `;

        Phone.contenido
            .querySelectorAll("[data-comprar]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.comprar(boton.dataset.comprar);
                });
            });
    },

    async obtenerPatrimonioSQL() {

        const vacio = {

            vehiculos: [],
            propiedades: [],
            negocios: []
        };

        // El patrimonio empresarial aparece
        // cuando se completa el primer reto de Victoria.

        if (!partida.retosCompletados.includes(
            "victoria-1"
        )) {

            return vacio;
        }

        // Reconstrucción en una base independiente.
        // No modificamos la base utilizada por la terminal.

        const db = await Database.crearBase("victoria");

        try {

            for (let id = 1; id <= 5; id++) {

                if (partida.retosCompletados.includes(
                    `victoria-${id}`
                )) {

                    const solucion =
                        VictoriaGame.retos[id]?.solucion;

                    if (solucion) db.exec(solucion);
                }
            }

            const estado =
                Database.obtenerEstadoVictoria(db);

            return {

                vehiculos: estado.garaje
                    .filter(g => g.id_jugador === 1)
                    .map(g => ({

                        ...estado.vehiculos.find(
                            v => v.id_vehiculo === g.id_vehiculo
                        ),

                        color: g.color
                    })),

                propiedades: estado.propiedades.filter(
                    p => p.id_jugador === 1
                ),

                negocios: estado.negocios.filter(
                    n => n.id_jugador === 1
                )
            };

        } finally {

            db.close();
        }
    },

    tarjetaPatrimonio(
        nombre,
        imagen,
        detalle,
        origen
    ) {

        return `
            <article class="economy-producto">

                ${this.imagen(imagen, nombre).replace('class="economy-imagen"', `class="economy-imagen ${nombre.includes("911 GT3") && detalle === "Color registrado: Morado" ? "gtd-porsche-morado" : ""}"`)}

                <div class="economy-producto-info">

                    <small class="economy-etiqueta">
                        ${this.escapar(origen)}
                    </small>

                    <h3>${this.escapar(nombre)}</h3>

                    <p>${this.escapar(detalle)}</p>

                    <span class="economy-adquirido">
                        ✓ EN PROPIEDAD
                    </span>

                </div>

            </article>
        `;
    },

    async mostrarPatrimonio(tipo = "vehiculos") {

        const partidaActual = partida;

        const aplicacionActual = Phone.aplicacionActual;

        const compras = this.catalogo.filter(
            p => p.categoria === tipo && this.posee(p)
        );

        Phone.contenido.innerHTML = `
            <div class="economy">
                <p>Cargando patrimonio...</p>
            </div>
        `;

        let patrimonio;

        try {

            patrimonio = await this.obtenerPatrimonioSQL();

        } catch (error) {

            console.error(error);

            if (
                partida === partidaActual &&
                Phone.aplicacionActual === aplicacionActual
            ) {

                Phone.contenido.textContent =
                    "No se ha podido cargar el patrimonio.";
            }

            return;
        }

        if (
            partida !== partidaActual ||
            Phone.aplicacionActual !== aplicacionActual
        ) return;

        let tarjetas = compras.map(p =>
            this.tarjetaPatrimonio(
                p.nombre,
                p.imagen,
                this.dinero(p.precio),
                "RECOMPENSA PERSONAL"
            )
        );

        if (tipo === "vehiculos") {

            tarjetas.push(

                ...patrimonio.vehiculos.map(v =>

                    this.tarjetaPatrimonio(
                        `${v.marca} ${v.modelo}`,
                        VictoriaGame.imagenesVehiculos[
                            v.modelo
                        ] || "",
                        `Color registrado: ${v.color}`,
                        "PATRIMONIO SQL"
                    )
                )
            );
        }

        if (tipo === "propiedades") {

            tarjetas.unshift(

                this.tarjetaPatrimonio(
                    "Apartamento inicial",
                    "assets/escenarios/02_apartamento_inicial.webp",
                    "Tu primera vivienda en Vice City.",
                    "PROPIEDAD INICIAL"
                )
            );

            tarjetas.push(

                ...patrimonio.propiedades.map(p =>

                    this.tarjetaPatrimonio(
                        p.nombre,
                        "assets/propiedades/ocean_view.png",
                        `${p.estado} · ${
                            this.dinero(p.precio)
                        }`,
                        "PATRIMONIO SQL"
                    )
                ),

                ...patrimonio.negocios.map(n =>

                    this.tarjetaPatrimonio(
                        n.nombre,
                        "assets/propiedades/old_gym.png",
                        `Ingresos registrados: ${
                            this.dinero(n.ingresos)
                        }`,
                        "NEGOCIO · PATRIMONIO SQL"
                    )
                )
            );
        }

        Phone.contenido.innerHTML = `

            <div class="economy">

                <header class="economy-cabecera">

                    <small>VICE CITY COLLECTION</small>

                    <h2>
                        ${
                            tipo === "vehiculos"
                                ? "MI GARAJE"
                                : "MI IMPERIO"
                        }
                    </h2>

                    <p>
                        ${tarjetas.length} bienes registrados
                    </p>

                </header>

                <div class="economy-grid">

                    ${
                        tarjetas.length

                            ? tarjetas.join("")

                            : `
                                <div class="economy-vacio">

                                    ${this.imagen(
                                        "assets/escenarios/07_garaje_vacio.png",
                                        "Garaje vacío"
                                    )}

                                    <h3>Tu garaje está vacío</h3>

                                    <p>
                                        Completa misiones o visita
                                        nuestra tienda.
                                    </p>

                                </div>
                            `
                    }

                </div>

                <p class="economy-nota">
                    Las recompensas personales se compran con
                    el saldo del juego. El patrimonio SQL procede
                    de las actividades de Victoria Enterprises.
                </p>

                <button id="economy-ir-tienda"
                        class="economy-boton">
                    VISITAR TIENDA
                </button>

                ${
                    tipo === "vehiculos"
                        ? `
                            <button id="economy-ir-garaje"
                                    class="economy-boton">
                                IR AL GARAJE
                            </button>
                        `
                        : ""
                }

            </div>
        `;

        document.getElementById("economy-ir-tienda")
            .addEventListener("click", () => {

                Phone.abrirApp("tienda");
            });

        document.getElementById("economy-ir-garaje")
            ?.addEventListener("click", () => {

                Phone.cerrar();

                abrirLocalizacion("garaje");
            });
    },

    mostrarBanco() {

        const movimientos = [

            {
                nombre: "Capital inicial",
                importe: 500
            }
        ];

        for (const id of partida.misionesCompletadas) {

            const recompensa = this.recompensas[id];

            if (recompensa) {

                movimientos.push({

                    nombre: recompensa.nombre,
                    importe: recompensa.dinero
                });
            }
        }

        for (const producto of this.catalogo) {

            if (
                producto.precio > 0 &&
                this.posee(producto)
            ) {

                movimientos.push({

                    nombre: producto.nombre,
                    importe: -producto.precio
                });
            }
        }

        const ingresos = movimientos.reduce(
            (total, m) => total + Math.max(m.importe, 0),
            0
        );

        const gastos = movimientos.reduce(
            (total, m) => total + Math.max(-m.importe, 0),
            0
        );

        Phone.contenido.innerHTML = `

            <div class="economy">

                <header class="economy-cabecera economy-bank">

                    <small>MAZE DATA BANK</small>

                    <h2>CUENTA PERSONAL</h2>

                    <div class="economy-saldo">

                        <span>Saldo disponible</span>

                        <strong>
                            ${this.dinero(partida.dinero)}
                        </strong>

                    </div>

                </header>

                <div class="economy-estadisticas">

                    <div>

                        <small>INGRESOS</small>

                        <strong class="economy-positivo">
                            ${this.dinero(ingresos)}
                        </strong>

                    </div>

                    <div>

                        <small>GASTOS</small>

                        <strong class="economy-negativo">
                            ${this.dinero(gastos)}
                        </strong>

                    </div>

                </div>

                <h3 class="economy-seccion">
                    RESUMEN DE MOVIMIENTOS
                </h3>

                ${movimientos.map(m => `

                    <div class="economy-movimiento">

                        <span>${this.escapar(m.nombre)}</span>

                        <strong class="${
                            m.importe >= 0
                                ? "economy-positivo"
                                : "economy-negativo"
                        }">

                            ${m.importe >= 0 ? "+" : "−"}

                            ${this.dinero(Math.abs(m.importe))}

                        </strong>

                    </div>

                `).join("")}

                <p class="economy-nota">
                    Cuenta personal independiente del saldo
                    empresarial utilizado en los ejercicios SQL.
                </p>

            </div>
        `;
    }
};


// ==========================================
// INTEGRACION CON EL TELEFONO
// ==========================================

const abrirAppOriginalEconomy = Phone.abrirApp;

Phone.abrirApp = function(nombre) {

    if (
        nombre !== "tienda" &&
        nombre !== "propiedades"
    ) {

        return abrirAppOriginalEconomy.call(this, nombre);
    }

    this.aplicacionActual = nombre;

    this.home.hidden = true;

    this.app.hidden = false;

    this.titulo.textContent =
        nombre === "tienda"
            ? "Vice City Lifestyle"
            : "Mi imperio";

    if (nombre === "tienda") {

        Economy.mostrarTienda();

    } else {

        Economy.mostrarPatrimonio("propiedades");
    }

    this.dialogo.scrollTop = 0;
};


Phone.mostrarGaraje = function() {

    Economy.mostrarPatrimonio("vehiculos");
};


Phone.mostrarBanco = function() {

    Economy.mostrarBanco();
};


// Añadir las nuevas aplicaciones al móvil.

// Añadir las nuevas aplicaciones al móvil.

[
    {
        id: "tienda",
        icono: "🛍️",
        nombre: "Lifestyle"
    },

    {
        id: "propiedades",
        icono: "🏙️",
        nombre: "Mi imperio"
    }

].forEach(app => {

    const boton = document.createElement("button");

    boton.dataset.app = app.id;

    boton.innerHTML = `
        <span class="app-icono app-${app.id}">
            ${app.icono}
        </span>

        <small>${app.nombre}</small>
    `;

    boton.addEventListener("click", () => {

        Phone.abrirApp(app.id);
    });

    Phone.home
        .querySelector(".telefono-apps")
        .appendChild(boton);
});