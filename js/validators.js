
// ==========================================
// GRAND THEFT DATA VI
// VALIDADORES EDUCATIVOS SQL
// ==========================================

const Validators = {

    // ======================================
    // UTILIDADES GENERALES
    // ======================================

    identificador(nombre) {

        return '"' +
            String(nombre).replaceAll('"', '""') +
            '"';
    },


    consultar(db, sql) {

        return Database.convertirResultados(
            db.exec(sql)
        );
    },


    tipoCompatible(tipoReal, tipoEsperado) {

        const tipo = String(tipoReal)
            .trim()
            .toUpperCase();

        switch (tipoEsperado) {

            case "INTEGER":

                return tipo.includes("INT");

            case "VARCHAR":

                return /CHAR|CLOB|TEXT/.test(tipo);

            case "DATE":

                return /DATE|TEXT|CHAR/.test(tipo);

            case "DECIMAL":

                return /DECIMAL|NUMERIC|REAL|DOUBLE|FLOAT/
                    .test(tipo);

            default:

                return tipo === tipoEsperado;
        }
    },


    // ======================================
    // ESQUEMA ESPERADO DE LUCIA
    // ======================================

    esquemaLucia: {

        clientes: {

            campos: {

                id_cliente: {
                    tipo: "INTEGER",
                    pk: true
                },

                nombre: {
                    tipo: "VARCHAR",
                    obligatorio: true
                },

                telefono: {
                    tipo: "VARCHAR"
                },

                email: {
                    tipo: "VARCHAR"
                }
            },

            referencias: []
        },

        vehiculos: {

            campos: {

                id_vehiculo: {
                    tipo: "INTEGER",
                    pk: true
                },

                matricula: {
                    tipo: "VARCHAR",
                    obligatorio: true
                },

                marca: {
                    tipo: "VARCHAR",
                    obligatorio: true
                },

                modelo: {
                    tipo: "VARCHAR",
                    obligatorio: true
                },

                id_cliente: {
                    tipo: "INTEGER",
                    obligatorio: true
                }
            },

            referencias: [

                {
                    campo: "id_cliente",
                    tabla: "clientes",
                    destino: "id_cliente"
                }
            ]
        },

        reparaciones: {

            campos: {

                id_reparacion: {
                    tipo: "INTEGER",
                    pk: true
                },

                id_vehiculo: {
                    tipo: "INTEGER",
                    obligatorio: true
                },

                fecha: {
                    tipo: "DATE",
                    obligatorio: true
                },

                descripcion: {
                    tipo: "VARCHAR"
                },

                coste: {
                    tipo: "DECIMAL",
                    obligatorio: true
                }
            },

            referencias: [

                {
                    campo: "id_vehiculo",
                    tabla: "vehiculos",
                    destino: "id_vehiculo"
                }
            ]
        }
    },


    // ======================================
    // VALIDAR ESTRUCTURA DE LUCIA
    // ======================================

    async validarLucia() {

        const original = await Database.obtenerBase(
            "lucia"
        );

        const errores = [];

        const comprobaciones = [];

        let copia = null;

        const registrar = (titulo, correcto, detalle) => {

            comprobaciones.push({

                titulo,
                correcto,
                detalle
            });

            if (!correcto) {

                errores.push(detalle);
            }
        };

        try {

            // Trabajamos sobre una copia independiente.

            copia = new Database.SQL.Database(
                original.export()
            );

            original.run("PRAGMA foreign_keys = ON;");

            copia.run("PRAGMA foreign_keys = ON;");

            const tablas = this.consultar(

                copia,

                `SELECT name
                 FROM sqlite_master
                 WHERE type = 'table'
                 AND name NOT LIKE 'sqlite_%';`

            ).map(fila => fila.name.toLowerCase());

            for (
                const [nombre, esperado]
                of Object.entries(this.esquemaLucia)
            ) {

                const existe = tablas.includes(nombre);

                registrar(

                    `Tabla ${nombre}`,

                    existe,

                    existe
                        ? `La tabla ${nombre} existe.`
                        : `Falta crear la tabla ${nombre}.`
                );

                if (!existe) continue;

                const estructura = this.consultar(

                    copia,

                    `PRAGMA table_info(
                        ${this.identificador(nombre)}
                    );`
                );

                const clavesPrimarias = estructura.filter(

                    campo => campo.pk > 0
                );

                for (
                    const [campo, reglas]
                    of Object.entries(esperado.campos)
                ) {

                    const real = estructura.find(

                        fila =>
                            fila.name.toLowerCase() === campo
                    );

                    registrar(

                        `${nombre}.${campo}`,

                        Boolean(real),

                        real
                            ? "Campo encontrado."
                            : `Falta el campo ${nombre}.${campo}.`
                    );

                    if (!real) continue;

                    const tipoCorrecto =
                        this.tipoCompatible(

                            real.type,

                            reglas.tipo
                        );

                    registrar(

                        `Tipo de ${nombre}.${campo}`,

                        tipoCorrecto,

                        tipoCorrecto

                            ? "Tipo de dato compatible."

                            : `Revisa el tipo de dato de ` +
                              `${nombre}.${campo}.`
                    );

                    if (reglas.pk) {

                        const pkCorrecta =

                            real.pk > 0 &&

                            clavesPrimarias.length === 1;

                        registrar(

                            `PK de ${nombre}`,

                            pkCorrecta,

                            pkCorrecta

                                ? "Clave primaria correcta."

                                : `${nombre}.${campo} debe ` +
                                  "ser la clave primaria."
                        );
                    }

                    if (reglas.obligatorio) {

                        const obligatorio =
                            real.notnull === 1;

                        registrar(

                            `NOT NULL de ${nombre}.${campo}`,

                            obligatorio,

                            obligatorio

                                ? "Campo obligatorio correcto."

                                : `El campo ${nombre}.${campo} ` +
                                  "debe ser obligatorio."
                        );
                    }
                }

                // Comprobar claves foráneas.

                const referencias = this.consultar(

                    copia,

                    `PRAGMA foreign_key_list(
                        ${this.identificador(nombre)}
                    );`
                );

                esperado.referencias.forEach(ref => {

                    const correcta = referencias.some(

                        real => {

                            const tabla =
                                String(real.table)
                                    .toLowerCase();

                            const campo =
                                String(real.from)
                                    .toLowerCase();

                            const destino =
                                String(real.to || "")
                                    .toLowerCase();

                            const grupo = referencias.filter(
                                fila => fila.id === real.id
                            );

                            return (

                                grupo.length === 1 &&

                                tabla === ref.tabla &&

                                campo === ref.campo &&

                                (
                                    destino === ref.destino ||
                                    destino === ""
                                )
                            );
                        }
                    );

                    registrar(

                        `FK ${nombre}.${ref.campo}`,

                        correcta,

                        correcta

                            ? "Referencia correcta."

                            : `Revisa la referencia de ` +
                              `${nombre}.${ref.campo} hacia ` +
                              `${ref.tabla}.${ref.destino}.`
                    );
                });
            }

            // Si la estructura no es correcta,
            // no realizar todavía pruebas de inserción.

            if (errores.length === 0) {

                this.probarRestriccionesLucia(

                    copia,

                    registrar
                );
            }

            const integridad = copia.exec(
                "PRAGMA foreign_key_check;"
            );

            const integridadCorrecta = integridad.every(

                resultado => resultado.values.length === 0
            );

            registrar(

                "Integridad referencial",

                integridadCorrecta,

                integridadCorrecta

                    ? "No existen referencias inválidas."

                    : "Existen registros con referencias inválidas."
            );

        } catch (error) {

            registrar(

                "Comprobación de la base de datos",

                false,

                error.message
            );

        } finally {

            if (copia) {

                copia.close();
            }
        }

        return {

            correcto: errores.length === 0,

            errores,

            comprobaciones
        };
    },


    // ======================================
    // PRUEBAS FUNCIONALES
    // ======================================

    probarRestriccionesLucia(db, registrar) {

        // Todos los cambios se realizan
        // exclusivamente en la copia.

        db.run("SAVEPOINT prueba_lucia;");

        try {

            // Vaciar las tablas en orden inverso
            // para evitar conflictos con datos existentes.

            db.run("DELETE FROM reparaciones;");
            db.run("DELETE FROM vehiculos;");
            db.run("DELETE FROM clientes;");

            // Insertar registros válidos.

            db.run(`

                INSERT INTO clientes
                    (id_cliente, nombre)
                VALUES
                    (1, 'Cliente de prueba');

                INSERT INTO vehiculos
                    (id_vehiculo, matricula,
                     marca, modelo, id_cliente)
                VALUES
                    (1, 'GTD0001',
                     'Pfister', 'Comet', 1);

                INSERT INTO reparaciones
                    (id_reparacion, id_vehiculo,
                     fecha, descripcion, coste)
                VALUES
                    (1, 1, '2026-01-15',
                     'Revisión', 150.50);

            `);

            registrar(

                "Inserción de datos válidos",

                true,

                "La base admite registros correctos."
            );

            // Comprobar que admite un coste cero.

            this.esperarAceptacion(

                db,

                `INSERT INTO reparaciones
                    (id_reparacion, id_vehiculo,
                     fecha, coste)
                 VALUES
                    (2, 1, '2026-01-16', 0);`,

                "Coste cero permitido",

                registrar
            );

            // Intentar duplicar una matrícula.

            this.esperarRechazo(

                db,

                `INSERT INTO vehiculos
                    (id_vehiculo, matricula,
                     marca, modelo, id_cliente)
                 VALUES
                    (2, 'GTD0001',
                     'Karin', 'Sultan', 1);`,

                "Matrícula única",

                "La matrícula no debe poder repetirse.",

                registrar
            );

            // Intentar insertar un coste negativo.

            this.esperarRechazo(

                db,

                `INSERT INTO reparaciones
                    (id_reparacion, id_vehiculo,
                     fecha, coste)
                 VALUES
                    (3, 1, '2026-01-17', -50);`,

                "Coste no negativo",

                "Añade una restricción que impida costes negativos.",

                registrar
            );

            // Intentar utilizar un cliente inexistente.

            this.esperarRechazo(

                db,

                `INSERT INTO vehiculos
                    (id_vehiculo, matricula,
                     marca, modelo, id_cliente)
                 VALUES
                    (3, 'GTD0003',
                     'Grotti', 'Turismo', 999);`,

                "Referencia vehículo-cliente",

                "Un vehículo no puede pertenecer a un cliente inexistente.",

                registrar
            );

            // Intentar utilizar un vehículo inexistente.

            this.esperarRechazo(

                db,

                `INSERT INTO reparaciones
                    (id_reparacion, id_vehiculo,
                     fecha, coste)
                 VALUES
                    (4, 999, '2026-01-18', 100);`,

                "Referencia reparación-vehículo",

                "Una reparación debe pertenecer a un vehículo existente.",

                registrar
            );

        } catch (error) {

            registrar(

                "Prueba de funcionamiento",

                false,

                "La estructura no admite los registros " +
                "válidos esperados: " + error.message
            );

        } finally {

            db.run("ROLLBACK TO prueba_lucia;");

            db.run("RELEASE prueba_lucia;");
        }
    },


    // ======================================
    // COMPROBAR OPERACIONES INVALIDAS
    // ======================================

    esperarRechazo(
        db,
        sql,
        titulo,
        mensajeError,
        registrar
    ) {

        let rechazado = false;

        db.run("SAVEPOINT prueba_individual;");

        try {

            db.run(sql);

        } catch (error) {

            rechazado = /constraint/i.test(error.message);

        } finally {

            db.run("ROLLBACK TO prueba_individual;");

            db.run("RELEASE prueba_individual;");
        }

        registrar(

            titulo,

            rechazado,

            rechazado

                ? "Restricción aplicada correctamente."

                : mensajeError
        );
    },


    // ======================================
    // COMPROBAR OPERACIONES VALIDAS
    // ======================================

    esperarAceptacion(
        db,
        sql,
        titulo,
        registrar
    ) {

        let aceptado = false;

        db.run("SAVEPOINT prueba_individual;");

        try {

            db.run(sql);

            aceptado = true;

        } catch (error) {

            aceptado = false;

        } finally {

            db.run("ROLLBACK TO prueba_individual;");

            db.run("RELEASE prueba_individual;");
        }

        registrar(

            titulo,

            aceptado,

            aceptado

                ? "Operación válida aceptada."

                : "La base rechaza una operación que debería permitir."
        );
    }
};


// ==========================================
// VALIDACION DE CONSULTAS SELECT
// ==========================================

Object.assign(Validators, {

    normalizarValor(valor) {

        if (typeof valor === "number") {

            return Math.round(valor * 1000000)
                / 1000000;
        }

        return valor;
    },


    normalizarFilas(filas, ordenImportante) {

        const normalizadas = filas.map(fila =>

            JSON.stringify(

                fila.map(valor =>
                    this.normalizarValor(valor)
                )
            )
        );

        if (!ordenImportante) {

            normalizadas.sort();
        }

        return normalizadas;
    },


    async validarConsulta(mision, codigo, reglas) {

        const comprobaciones = [];

        const registrar = (
            titulo,
            correcto,
            detalle
        ) => {

            comprobaciones.push({

                titulo,
                correcto,
                detalle
            });
        };

        const finalizar = (resultados = []) => {

            const errores = comprobaciones

                .filter(item => !item.correcto)

                .map(item => item.detalle);

            return {

                correcto: errores.length === 0,

                errores,

                comprobaciones,

                resultados
            };
        };

        if (!codigo?.trim()) {

            registrar(

                "Consulta SQL",

                false,

                "Escribe una consulta antes de validar."
            );

            return finalizar();
        }

        // Ejecutar la consulta del alumno.

        const respuesta = await Database.ejecutarConsulta(

            mision,

            codigo
        );

        registrar(

            "Ejecución SQL",

            respuesta.correcto,

            respuesta.correcto

                ? "La consulta se ejecuta correctamente."

                : respuesta.error
        );

        if (!respuesta.correcto) {

            return finalizar();
        }

        // Eliminar comentarios y literales para
        // comprobar los conceptos SQL utilizados.

        const codigoAnalizado =
            this.limpiarCodigoSQL(codigo);

        for (const requisito of reglas.requisitos || []) {

            const correcto = requisito.patron.test(

                codigoAnalizado
            );

            registrar(

                requisito.titulo,

                correcto,

                correcto

                    ? "Concepto SQL utilizado."

                    : requisito.mensaje
            );
        }

        // Ejecutar la solución de referencia.

        const esperado = await Database.ejecutarConsulta(

            mision,

            reglas.solucion
        );

        if (!esperado.correcto) {

            throw new Error(

                "No se ha podido ejecutar " +
                "la consulta de referencia."
            );
        }

        const actual = respuesta.resultados[0];

        const referencia = esperado.resultados[0];
                if (!actual || !referencia) {

            registrar(
                "Resultado de la consulta",
                false,
                "La consulta debe devolver un conjunto de resultados."
            );

            return finalizar(respuesta.resultados);
        }

        const columnasCorrectas =

            actual.columns.length ===

            referencia.columns.length;

        registrar(

            "Columnas devueltas",

            columnasCorrectas,

            columnasCorrectas

                ? "Número de columnas correcto."

                : `La consulta debe devolver ` +
                  `${referencia.columns.length} columnas.`
        );

        const cantidadCorrecta =

            actual.values.length ===

            referencia.values.length;

        registrar(

            "Cantidad de registros",

            cantidadCorrecta,

            cantidadCorrecta

                ? "Número de registros correcto."

                : "Revisa las condiciones de búsqueda " +
                  "y los registros seleccionados."
        );

        const filasActuales = this.normalizarFilas(

            actual.values,

            reglas.ordenImportante
        );

        const filasEsperadas = this.normalizarFilas(

            referencia.values,

            reglas.ordenImportante
        );

        const datosCorrectos =

            JSON.stringify(filasActuales) ===

            JSON.stringify(filasEsperadas);

        registrar(

            "Resultado de la consulta",

            datosCorrectos,

            datosCorrectos

                ? "La información obtenida es correcta."

                : "Los resultados no coinciden con " +
                  "la información solicitada."
        );

        return finalizar(respuesta.resultados);
    }
});

// ==========================================
// VICTORIA - VALIDACION DE MODIFICACIONES
// ==========================================

Object.assign(Validators, {

    normalizarEstadoVictoria(filas) {

        return filas.map(fila => {

            const claves = Object.keys(fila).sort();

            const normalizada = {};

            claves.forEach(clave => {

                normalizada[clave] = fila[clave];
            });

            return JSON.stringify(normalizada);

        }).sort();
    },


    async validarModificacion(mision, codigo, reglas) {

        const errores = [];

        const comprobaciones = [];

        // Ejecutar la solución del alumno

        const intento = await Database.probarModificacion(

            mision,

            codigo
        );

        if (!intento.correcto) {

            return {

                correcto: false,

                errores: [intento.error],

                comprobaciones: [],

                resultados: []
            };
        }

        // Ejecutar la solución de referencia

        const referencia = await Database.probarModificacion(

            mision,

            reglas.solucion
        );

        if (!referencia.correcto) {

            return {

                correcto: false,

                errores: [

                    "No se ha podido ejecutar la solución " +
                    "de referencia: " + referencia.error
                ],

                comprobaciones: [],

                resultados: []
            };
        }

        // Eliminar comentarios y textos literales
        // para comprobar los conceptos SQL utilizados

        const codigoLimpio =
            this.limpiarCodigoSQL(codigo);

        // Comprobar requisitos educativos

        (reglas.requisitos || []).forEach(regla => {

            const correcta = regla.patron.test(
                codigoLimpio
            );

            comprobaciones.push({

                titulo: regla.titulo,

                correcta,

                correcto: correcta
            });

            if (!correcta) {

                errores.push(regla.mensaje);
            }
        });

        // Comparar todas las tablas

        Object.keys(referencia.estado).forEach(tabla => {

            const esperado = this.normalizarEstadoVictoria(

                referencia.estado[tabla]
            );

            const obtenido = this.normalizarEstadoVictoria(

                intento.estado[tabla]
            );

            const correcta =

                JSON.stringify(esperado) ===
                JSON.stringify(obtenido);

            comprobaciones.push({

                titulo: `Estado de la tabla ${tabla}`,

                correcta,

                correcto: correcta
            });

            if (!correcta) {

                errores.push(

                    `Los registros de la tabla "${tabla}" ` +

                    "no coinciden con el estado esperado. " +

                    "Comprueba los datos modificados."
                );
            }
        });

        return {

            correcto: errores.length === 0,

            errores,

            comprobaciones,

            resultados: intento.resultados,

            estado: intento.estado
        };
    }
});

// ==========================================
// ANALISIS DE INSTRUCCIONES SQL
// ==========================================

Validators.limpiarCodigoSQL = function(codigo) {

    return String(codigo ?? "").replace(
        /'(?:''|[^'])*'|"(?:\"\"|[^"])*"|`(?:``|[^`])*`|\[[^\]]*\]|--[^\r\n]*|\/\*[\s\S]*?\*\//g,
        " "
    );
};