
// ==========================================
// GRAND THEFT DATA VI
// TERMINAL SQL INTERACTIVA
// ==========================================

const Terminal = {

    dialogo: document.getElementById("terminal-sql"),

    editor: document.getElementById("terminal-editor"),

    lineas: document.getElementById("terminal-lineas"),

    resultados: document.getElementById(
        "terminal-resultados"
    ),

    estado: document.getElementById("terminal-estado"),

    tablas: document.getElementById("terminal-tablas"),

    detalleTabla: document.getElementById(
        "terminal-detalle-tabla"
    ),

    tiempo: document.getElementById("terminal-tiempo"),

    botonEjecutar: document.getElementById(
        "terminal-ejecutar"
    ),

    misionActual: null,

    tablaActual: null,

    ocupado: false,

    historial: {
        lucia: [],
        dante: [],
        victoria: []
    },

    borradores: {
        lucia: "",
        dante: "",
        victoria: ""
    },

    empresas: {

        lucia: "Lucia's Customs",

        dante: "Dante Motors",

        victoria: "Victoria Enterprises"
    },


    // ======================================
    // ABRIR TERMINAL
    // ======================================

    async abrir(mision) {

        if (this.ocupado) return;

        if (!Object.hasOwn(this.empresas, mision)) {

            console.error("Misión no válida:", mision);

            return;
        }

        this.misionActual = mision;
        this.tablaActual = null;

        document.getElementById(
            "terminal-empresa"
        ).textContent = this.empresas[mision];

        document.getElementById(
            "terminal-base-nombre"
        ).textContent = `${mision}.sqlite`;

        this.editor.value = this.borradores[mision];

        this.detalleTabla.innerHTML = "";
        this.tablas.textContent = "Cargando tablas...";

        this.resultados.textContent =
            "Escribe una instrucción SQL para comenzar.";

        this.tiempo.textContent = "";

        this.actualizarLineas();
        this.mostrarHistorial();

        this.cambiarEstado(
            "Conectando con SQLite..."
        );

        if (!this.dialogo.open) {

            this.dialogo.showModal();
        }

        this.bloquear(true);

        try {

            await Database.obtenerBase(mision);

            await this.actualizarExplorador();

            this.cambiarEstado(
                "✓ Base de datos preparada.",
                "exito"
            );

        } catch (error) {

            this.cambiarEstado(
                error.message,
                "error"
            );

        } finally {

            this.bloquear(false);

            this.editor.focus();
        }
    },


    // ======================================
    // CERRAR TERMINAL
    // ======================================

    cerrar() {

        if (this.ocupado) return;

        this.guardarBorrador();

        this.dialogo.close();
    },


    guardarBorrador() {

        if (this.misionActual) {

            this.borradores[this.misionActual] =
                this.editor.value;
        }
    },


    // ======================================
    // BLOQUEAR ACCIONES DURANTE EJECUCION
    // ======================================

    bloquear(valor) {

        this.ocupado = valor;

        [
            "terminal-ejecutar",
            "terminal-reiniciar",
            "terminal-actualizar",
            "terminal-limpiar",
            "terminal-cerrar",
            "terminal-ayuda"

        ].forEach(id => {

            document.getElementById(id)
                .disabled = valor;
        });

        this.editor.readOnly = valor;

        this.botonEjecutar.textContent = valor
            ? "PROCESANDO..."
            : "▶ EJECUTAR";
    },


    // ======================================
    // ESTADO
    // ======================================

    cambiarEstado(mensaje, tipo = "") {

        this.estado.className = "terminal-estado";

        if (tipo) {

            this.estado.classList.add(tipo);
        }

        this.estado.textContent = mensaje;
    },


    // ======================================
    // NUMEROS DE LINEA
    // ======================================

    actualizarLineas() {

        const cantidad =
            this.editor.value.split("\n").length;

        this.lineas.textContent = Array.from(

            { length: cantidad },

            (_, i) => i + 1

        ).join("\n");

        this.lineas.scrollTop =
            this.editor.scrollTop;
    },


    // ======================================
    // EXPLORADOR DE TABLAS
    // ======================================

    async actualizarExplorador() {

        const nombres = await Database.obtenerTablas(
            this.misionActual
        );

        this.tablas.innerHTML = "";

        if (nombres.length === 0) {

            const mensaje = document.createElement("p");

            mensaje.className = "terminal-vacio";

            mensaje.textContent =
                "Todavía no existen tablas. " +
                "Utiliza CREATE TABLE para crearlas.";

            this.tablas.appendChild(mensaje);

            this.detalleTabla.innerHTML = "";

            this.tablaActual = null;

            return;
        }

        nombres.forEach(nombre => {

            const boton =
                document.createElement("button");

            boton.className = "terminal-tabla-boton";

            boton.textContent = `▤ ${nombre}`;

            if (nombre === this.tablaActual) {

                boton.classList.add("activa");
            }

            boton.addEventListener("click", async () => {

                if (this.ocupado) return;

                this.bloquear(true);

                try {

                    await this.mostrarEstructura(nombre);

                } catch (error) {

                    this.cambiarEstado(
                        error.message,
                        "error"
                    );

                } finally {

                    this.bloquear(false);
                }
            });

            this.tablas.appendChild(boton);
        });

        if (nombres.includes(this.tablaActual)) {

            await this.mostrarEstructura(
                this.tablaActual
            );

        } else {

            this.tablaActual = null;

            this.detalleTabla.innerHTML = "";
        }
    },


    // ======================================
    // MOSTRAR ESTRUCTURA DE UNA TABLA
    // ======================================

    async mostrarEstructura(nombre) {

        this.tablaActual = nombre;

        const campos = await Database.obtenerEstructura(

            this.misionActual,

            nombre
        );

        const db = await Database.obtenerBase(
            this.misionActual
        );

        const nombreSeguro =
            nombre.replaceAll('"', '""');

        const clavesForaneas =
            Database.convertirResultados(

                db.exec(
                    `PRAGMA foreign_key_list("${nombreSeguro}");`
                )
            );

        this.detalleTabla.innerHTML = "";

        const panel = document.createElement("div");

        panel.className = "terminal-tabla-detalle";

        const titulo = document.createElement("h4");

        titulo.textContent = nombre;

        panel.appendChild(titulo);

        campos.forEach(campo => {

            const fila = document.createElement("div");

            fila.className = "terminal-campo";

            const etiqueta =
                document.createElement("strong");

            const esFK = clavesForaneas.some(

                clave => clave.from === campo.name
            );

            etiqueta.textContent =

                `${campo.pk ? "🔑 " : ""}` +

                `${esFK ? "🔗 " : ""}` +

                campo.name;

            const tipo = document.createElement("small");

            tipo.textContent =

                `${campo.type || "Sin tipo declarado"}` +

                `${campo.pk ? " · PK" : ""}` +

                `${esFK ? " · FK" : ""}` +

                `${campo.notnull ? " · NOT NULL" : ""}`;

            fila.append(etiqueta, tipo);

            panel.appendChild(fila);
        });

        const boton = document.createElement("button");

        boton.className = "terminal-boton";

        boton.textContent = "VER REGISTROS";

        boton.style.marginTop = "12px";

        boton.addEventListener("click", async () => {

            if (this.ocupado) return;

            await this.ejecutar(

                `SELECT * FROM "${nombreSeguro}";`
            );
        });

        panel.appendChild(boton);

        this.detalleTabla.appendChild(panel);

        this.tablas
            .querySelectorAll(".terminal-tabla-boton")
            .forEach(botonTabla => {

                botonTabla.classList.toggle(

                    "activa",

                    botonTabla.textContent === `▤ ${nombre}`
                );
            });
    },


    // ======================================
    // EJECUTAR SQL
    // ======================================

    async ejecutar(codigo = this.editor.value) {

        if (this.ocupado) return;

        if (!codigo.trim()) {

            this.cambiarEstado(

                "Introduce una instrucción SQL.",

                "error"
            );

            return;
        }

        this.bloquear(true);

        this.resultados.innerHTML = "";

        this.cambiarEstado("Ejecutando SQL...");

        const inicio = performance.now();

        try {

            const resultado = await Database.ejecutar(

                this.misionActual,

                codigo
            );

            const duracion = performance.now() - inicio;

            this.tiempo.textContent =
                `${duracion.toFixed(2)} ms`;

            this.agregarHistorial(

                codigo,

                resultado.correcto
            );

            if (!resultado.correcto) {

                this.cambiarEstado(

                    `✕ ${resultado.error}`,

                    "error"
                );

                this.resultados.textContent =
                    "Revisa la instrucción y vuelve a intentarlo.";

            } else {

                this.cambiarEstado(

                    "✓ Instrucción ejecutada correctamente.",

                    "exito"
                );

                if (resultado.resultados.length) {

                    this.mostrarResultados(
                        resultado.resultados
                    );

                } else {

                    this.resultados.textContent =
                        "La instrucción no devuelve una tabla de resultados.";
                }
            }

            // Actualizar incluso después de un error:
            // una instrucción anterior del mismo bloque
            // podría haberse ejecutado correctamente.

            await this.actualizarExplorador();

        } catch (error) {

            this.cambiarEstado(

                error.message,

                "error"
            );

        } finally {

            this.bloquear(false);
        }
    },


    // ======================================
    // VISUALIZAR RESULTADOS
    // ======================================

    mostrarResultados(resultados) {

        this.resultados.innerHTML = "";

        resultados.forEach((resultado, indice) => {

            const titulo = document.createElement("h4");

            titulo.textContent =

                `Resultado ${indice + 1} · ` +

                `${resultado.values.length} registros`;

            this.resultados.appendChild(titulo);

            const contenedor =
                document.createElement("div");

            contenedor.className =
                "terminal-tabla-scroll";

            const tabla =
                document.createElement("table");

            tabla.className =
                "terminal-tabla-resultados";

            const thead = document.createElement("thead");

            const cabecera = document.createElement("tr");

            resultado.columns.forEach(columna => {

                const th = document.createElement("th");

                th.textContent = columna;

                cabecera.appendChild(th);
            });

            thead.appendChild(cabecera);

            tabla.appendChild(thead);

            const tbody = document.createElement("tbody");

            // Limitar las filas mostradas para evitar
            // saturar la interfaz.

            resultado.values.slice(0, 200)
                .forEach(fila => {

                    const tr = document.createElement("tr");

                    fila.forEach(valor => {

                        const td =
                            document.createElement("td");

                        if (valor === null) {

                            td.textContent = "NULL";

                            td.className = "terminal-null";

                        } else {

                            td.textContent = String(valor);
                        }

                        tr.appendChild(td);
                    });

                    tbody.appendChild(tr);
                });

            tabla.appendChild(tbody);

            contenedor.appendChild(tabla);

            this.resultados.appendChild(contenedor);

            if (resultado.values.length > 200) {

                const aviso = document.createElement("p");

                aviso.textContent =
                    "Se muestran los primeros 200 registros.";

                this.resultados.appendChild(aviso);
            }
        });
    },


    // ======================================
    // HISTORIAL
    // ======================================

    agregarHistorial(codigo, correcto) {

        const historial =
            this.historial[this.misionActual];

        historial.unshift({

            codigo: codigo,

            correcto: correcto
        });

        // Conservar las últimas 20 ejecuciones.

        historial.splice(20);

        this.mostrarHistorial();
    },


    mostrarHistorial() {

        const contenedor = document.getElementById(
            "terminal-historial-lista"
        );

        contenedor.innerHTML = "";

        const historial =
            this.historial[this.misionActual] || [];

        if (!historial.length) {

            contenedor.textContent =
                "Todavía no hay consultas ejecutadas.";

            return;
        }

        historial.forEach(item => {

            const boton =
                document.createElement("button");

            boton.className =
                "terminal-historial-item";

            boton.textContent =

                `${item.correcto ? "✓" : "✕"} ` +

                item.codigo.slice(0, 180);

            boton.title = "Recuperar instrucción";

            boton.addEventListener("click", () => {

                if (this.ocupado) return;

                this.editor.value = item.codigo;

                this.actualizarLineas();

                this.guardarBorrador();

                this.editor.focus();
            });

            contenedor.appendChild(boton);
        });
    },


    // ======================================
    // LIMPIAR EDITOR
    // ======================================

    limpiar() {

        if (this.ocupado) return;

        this.editor.value = "";

        this.actualizarLineas();

        this.guardarBorrador();

        this.editor.focus();
    },


    // ======================================
    // REINICIAR BASE DE DATOS
    // ======================================

    async reiniciar() {

        if (this.ocupado) return;

        const confirmado = window.confirm(
            this.misionActual === "victoria"
                ? "¿Quieres reiniciar la base de datos? " +
                "Se conservarán las modificaciones de los retos completados."
                : "¿Quieres restaurar la base de datos original? " +
                "Se perderán los cambios SQL realizados en esta sesión de práctica."
        );

        if (!confirmado) return;

        this.bloquear(true);

        try {

           if (this.misionActual === "victoria") {
                await Database.restaurarVictoria();
            } else {
                await Database.reiniciar(this.misionActual);
            }

            this.tablaActual = null;

            this.detalleTabla.innerHTML = "";

            this.resultados.innerHTML = "";

            this.tiempo.textContent = "";

            await this.actualizarExplorador();

            this.cambiarEstado(
                this.misionActual === "victoria"
                    ? "✓ Base de datos restaurada. Progreso anterior conservado."
                    : "✓ Base de datos restaurada correctamente.",
                "exito"
            );

        } catch (error) {

            this.cambiarEstado(

                error.message,

                "error"
            );

        } finally {

            this.bloquear(false);
        }
    },


    // ======================================
    // ABRIR SQLPEDIA
    // ======================================

    abrirAyuda() {

        if (this.ocupado) return;

        this.guardarBorrador();

        // El teléfono se abre encima de la terminal.
        // Al cerrarlo se vuelve al editor SQL.

        Phone.abrir();

        Phone.abrirApp("sqlpedia");
    }
};


// ==========================================
// EVENTOS
// ==========================================

document.getElementById("terminal-cerrar")
    .addEventListener("click", () => {

        Terminal.cerrar();
    });

document.getElementById("terminal-ejecutar")
    .addEventListener("click", () => {

        Terminal.ejecutar();
    });

document.getElementById("terminal-limpiar")
    .addEventListener("click", () => {

        Terminal.limpiar();
    });

document.getElementById("terminal-reiniciar")
    .addEventListener("click", () => {

        Terminal.reiniciar();
    });

document.getElementById("terminal-ayuda")
    .addEventListener("click", () => {

        Terminal.abrirAyuda();
    });

document.getElementById("terminal-actualizar")
    .addEventListener("click", async () => {

        if (Terminal.ocupado) return;

        Terminal.bloquear(true);

        try {

            await Terminal.actualizarExplorador();

        } catch (error) {

            Terminal.cambiarEstado(

                error.message,

                "error"
            );

        } finally {

            Terminal.bloquear(false);
        }
    });

Terminal.editor.addEventListener("input", () => {

    Terminal.actualizarLineas();

    Terminal.guardarBorrador();
});

Terminal.editor.addEventListener("scroll", () => {

    Terminal.lineas.scrollTop =
        Terminal.editor.scrollTop;
});

Terminal.dialogo.addEventListener("cancel", evento => {

    evento.preventDefault();

    Terminal.cerrar();
});

Terminal.dialogo.addEventListener("keydown", evento => {

    if (

        (evento.metaKey || evento.ctrlKey) &&

        evento.key === "Enter"

    ) {

        evento.preventDefault();

        Terminal.ejecutar();
    }
});

Terminal.editor.addEventListener("keydown", evento => {

    if (evento.key === "Tab" && !evento.shiftKey) {

        if (Terminal.ocupado) return;

        evento.preventDefault();

        const inicio =
            Terminal.editor.selectionStart;

        const fin =
            Terminal.editor.selectionEnd;

        Terminal.editor.setRangeText(

            "    ",

            inicio,

            fin,

            "end"
        );

        Terminal.actualizarLineas();

        Terminal.guardarBorrador();
    }
});


// ==========================================
// INTEGRACION CON RETOS EDUCATIVOS
// ==========================================

Object.assign(Terminal, {

    configuracionReto: null,

    async abrirReto(mision, configuracion) {

        if (this.ocupado || this.dialogo.open) return;

        this.configuracionReto = configuracion;

        await this.abrir(mision);

        if (!this.dialogo.open) {

            this.configuracionReto = null;

            return;
        }

        document.getElementById(
            "terminal-validar"
        ).hidden = false;

        document.getElementById(
            "terminal-modo"
        ).textContent = configuracion.titulo;
    },


    async validarReto() {

        if (

            this.ocupado ||

            !this.configuracionReto

        ) return;

        this.bloquear(true);

        this.cambiarEstado(
            "Comprobando la solución..."
        );

        try {

            const resultado =
                await this.configuracionReto.validar();

            this.mostrarValidacion(resultado);

            if (resultado.correcto) {

                this.cambiarEstado(

                    "✓ Todas las comprobaciones superadas.",

                    "exito"
                );

                const boton =
                    document.createElement("button");

                boton.className =
                    "terminal-boton validar";

                boton.textContent =
                    "ENTREGAR SOLUCIÓN Y CONTINUAR →";

                boton.addEventListener("click", () => {

                    if (this.ocupado) return;

                    const alCompletar =
                        this.configuracionReto?.alCompletar;

                    this.cerrar();

                    if (alCompletar) {

                        alCompletar(resultado);
                    }
                });

                this.resultados.appendChild(boton);

            } else {

                this.cambiarEstado(

                    `Se han detectado ${resultado.errores.length} ` +
                    "aspectos que debes revisar.",

                    "error"
                );
            }

        } catch (error) {

            this.cambiarEstado(

                error.message,

                "error"
            );

        } finally {

            this.bloquear(false);
        }
    },


    mostrarValidacion(resultado) {

        this.resultados.innerHTML = "";

        const correctas =
            resultado.comprobaciones.filter(

                comprobacion => comprobacion.correcto

            ).length;

        const resumen = document.createElement("div");

        resumen.className =
            "terminal-validacion-resumen";

        resumen.textContent =

            `${correctas} / ` +

            `${resultado.comprobaciones.length} ` +

            "comprobaciones superadas";

        this.resultados.appendChild(resumen);

        resultado.comprobaciones.forEach(item => {

            const fila = document.createElement("div");

            fila.className =

                "terminal-validacion-item " +

                (item.correcto ? "correcta" : "incorrecta");

            const titulo = document.createElement("strong");

            titulo.textContent =

                `${item.correcto ? "✓" : "✕"} ${item.titulo}`;

            const detalle = document.createElement("p");

            detalle.textContent = item.detalle;

            fila.append(titulo, detalle);

            this.resultados.appendChild(fila);
        });
    }
});


// ==========================================
// BLOQUEAR TAMBIEN EL BOTON DE VALIDACION
// ==========================================

const bloquearTerminalOriginal =
    Terminal.bloquear.bind(Terminal);

Terminal.bloquear = function(valor) {

    bloquearTerminalOriginal(valor);

    document.getElementById(
        "terminal-validar"
    ).disabled = valor;
};


// ==========================================
// RESTAURAR MODO PRACTICA AL CERRAR
// ==========================================

Terminal.dialogo.addEventListener("close", () => {

    // Si ya se ha vuelto a abrir, no limpiar
    // la configuración de la nueva sesión.

    if (Terminal.dialogo.open) return;

    Terminal.configuracionReto = null;

    document.getElementById(
        "terminal-validar"
    ).hidden = true;

    document.getElementById(
        "terminal-modo"
    ).textContent = "MODO PRÁCTICA";
});


// ==========================================
// EVENTO DE VALIDACION
// ==========================================

document.getElementById("terminal-validar")
    .addEventListener("click", () => {

        Terminal.validarReto();
    });

// Invalidar la validación anterior
// cuando se vuelve a ejecutar SQL.

const ejecutarTerminalOriginal =
    Terminal.ejecutar.bind(Terminal);

Terminal.ejecutar = async function(codigo) {

    if (this.ocupado) return;

    if (this.configuracionReto) {

        this.resultados.innerHTML = "";
    }

    return await ejecutarTerminalOriginal(codigo);
};