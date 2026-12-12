
// ==========================================
// GRAND THEFT DATA VI
// GESTOR DE BASES DE DATOS
// ==========================================

const Database = {

    SQL: null,

    inicializacion: null,

    bases: new Map(),

    archivos: {
        lucia: "data/lucia.sql",
        dante: "data/dante.sql",
        victoria: "data/victoria.sql"
    },


    // ======================================
    // INICIALIZAR SQLITE
    // ======================================

    async inicializar() {

        if (!this.inicializacion) {

            this.inicializacion = initSqlJs({

                locateFile: archivo => `lib/${archivo}`

            }).then(SQL => {

                this.SQL = SQL;

                console.log(
                    "[GTD VI] Motor SQLite preparado."
                );

                return SQL;

            }).catch(error => {

                this.inicializacion = null;

                throw error;
            });
        }

        return this.inicializacion;
    },


    // ======================================
    // CREAR BASE DE DATOS
    // ======================================

    async crearBase(mision) {

        if (!Object.hasOwn(this.archivos, mision)) {

            throw new Error(
                `Misión desconocida: ${mision}`
            );
        }

        await this.inicializar();

        const respuesta = await fetch(
            this.archivos[mision]
        );

        if (!respuesta.ok) {

            throw new Error(
                `No se pudo cargar ${this.archivos[mision]}`
            );
        }

        const codigoSQL = await respuesta.text();

        const db = new this.SQL.Database();

        try {

            db.run("PRAGMA foreign_keys = ON;");

            db.exec(codigoSQL);

            return db;

        } catch (error) {

            db.close();

            throw error;
        }
    },


    // ======================================
    // OBTENER BASE DE DATOS
    // ======================================

    async obtenerBase(mision) {

        if (!this.bases.has(mision)) {

            const carga = this.crearBase(mision);

            this.bases.set(mision, carga);

            carga.catch(() => {

                if (this.bases.get(mision) === carga) {

                    this.bases.delete(mision);
                }
            });
        }

        return await this.bases.get(mision);
    },


    // ======================================
    // EJECUTAR CODIGO SQL
    // ======================================

    async ejecutar(mision, codigoSQL) {

        try {

            if (
                typeof codigoSQL !== "string" ||
                !codigoSQL.trim()
            ) {

                throw new Error(
                    "Introduce una instrucción SQL."
                );
            }

            const db = await this.obtenerBase(mision);

            const resultados = db.exec(codigoSQL);

            return {

                correcto: true,

                resultados: resultados,

                filasAfectadas: db.getRowsModified(),

                error: null
            };

        } catch (error) {

            return {

                correcto: false,

                resultados: [],

                filasAfectadas: 0,

                error: error.message
            };
        }
    },


    // ======================================
    // OBTENER TABLAS
    // ======================================

    async obtenerTablas(mision) {

        const db = await this.obtenerBase(mision);

        const resultado = db.exec(`

            SELECT name
            FROM sqlite_master
            WHERE type = 'table'
            AND name NOT LIKE 'sqlite_%'
            ORDER BY name;

        `);

        if (!resultado.length) {

            return [];
        }

        return resultado[0].values.map(
            fila => fila[0]
        );
    },


    // ======================================
    // OBTENER ESTRUCTURA DE UNA TABLA
    // ======================================

    async obtenerEstructura(mision, tabla) {

        const db = await this.obtenerBase(mision);

        const tablas = await this.obtenerTablas(mision);

        if (!tablas.includes(tabla)) {

            throw new Error(
                `La tabla ${tabla} no existe.`
            );
        }

        const nombreSeguro = tabla.replaceAll(
            '"', '""'
        );

        const resultado = db.exec(

            `PRAGMA table_info("${nombreSeguro}");`

        );

        return this.convertirResultados(resultado);
    },


    // ======================================
    // CONSULTAR REGISTROS DE UNA TABLA
    // ======================================

    async obtenerRegistros(mision, tabla) {

        const db = await this.obtenerBase(mision);

        const tablas = await this.obtenerTablas(mision);

        if (!tablas.includes(tabla)) {

            throw new Error(
                `La tabla ${tabla} no existe.`
            );
        }

        const nombreSeguro = tabla.replaceAll(
            '"', '""'
        );

        const resultado = db.exec(

            `SELECT * FROM "${nombreSeguro}";`

        );

        return this.convertirResultados(resultado);
    },


    // ======================================
    // CONVERTIR RESULTADOS A OBJETOS
    // ======================================

    convertirResultados(resultados) {

        if (!resultados.length) {

            return [];
        }

        const resultado = resultados[0];

        return resultado.values.map(fila =>

            Object.fromEntries(

                resultado.columns.map(
                    (columna, indice) => [

                        columna,
                        fila[indice]
                    ]
                )
            )
        );
    },


    // ======================================
    // REINICIAR BASE DE DATOS
    // ======================================

    async reiniciar(mision) {

        const anterior = this.bases.get(mision);

        const nueva = this.crearBase(mision);

        this.bases.set(mision, nueva);

        try {

            const db = await nueva;

            if (anterior) {

                const antigua = await anterior.catch(
                    () => null
                );

                if (antigua) {

                    antigua.close();
                }
            }

            return db;

        } catch (error) {

            if (this.bases.get(mision) === nueva) {

                if (anterior) {

                    this.bases.set(mision, anterior);

                } else {

                    this.bases.delete(mision);
                }
            }

            throw error;
        }
    },


    // ======================================
    // CERRAR TODAS LAS BASES
    // ======================================

    async cerrarTodas() {

        const pendientes = [...this.bases.values()];

        this.bases.clear();

        const resultados = await Promise.allSettled(
            pendientes
        );

        resultados.forEach(resultado => {

            if (resultado.status === "fulfilled") {

                resultado.value.close();
            }
        });
    },


    // ======================================
    // COMPROBAR INTEGRIDAD REFERENCIAL
    // ======================================

    async comprobarIntegridad(mision) {

        const db = await this.obtenerBase(mision);

        const resultado = db.exec(

            "PRAGMA foreign_key_check;"

        );

        return {

            correcta:
                resultado.length === 0 ||
                resultado.every(
                    r => r.values.length === 0
                ),

            errores: this.convertirResultados(
                resultado
            )
        };
    }
};


// ==========================================
// INICIALIZACION DEL MOTOR
// ==========================================

Database.inicializar().catch(error => {

    console.error(

        "[GTD VI] Error al inicializar SQLite:",

        error
    );
});


// ==========================================
// CONSULTAS DE SOLO LECTURA
// ==========================================

Object.assign(Database, {

    async ejecutarConsulta(mision, codigoSQL) {

        let copia = null;
        let sentencia = null;

        try {

            if (
                typeof codigoSQL !== "string" ||
                !codigoSQL.trim()
            ) {

                throw new Error(
                    "Introduce una consulta SQL."
                );
            }

            // Eliminar comentarios iniciales y finales.

            const sql = codigoSQL
                .replace(/^\s*(?:(?:--[^\n]*(?:\n|$))|(?:\/\*[\s\S]*?\*\/))\s*/g, "")
                .trim();

            if (!/^(SELECT|WITH)\b/i.test(sql)) {

                throw new Error(

                    "En esta misión solo puedes " +
                    "realizar consultas SELECT."
                );
            }

            // Este ejercicio admite una consulta
            // por cada ejecución.

            const consulta = sql.replace(/;\s*$/, "");

            if (consulta.includes(";")) {

                throw new Error(

                    "Ejecuta una sola consulta cada vez."
                );
            }

            const original = await this.obtenerBase(
                mision
            );

            // Trabajar sobre una copia para proteger
            // los datos originales de Dante.

            copia = new this.SQL.Database(
                original.export()
            );

            original.run(
                "PRAGMA foreign_keys = ON;"
            );

            copia.run(
                "PRAGMA foreign_keys = ON;"
            );

            copia.run(
                "PRAGMA query_only = ON;"
            );

            sentencia = copia.prepare(consulta);

            const columnas =
                sentencia.getColumnNames();

            if (!columnas.length) {

                throw new Error(

                    "La consulta debe devolver información."
                );
            }

            const filas = [];

            while (sentencia.step()) {

                filas.push(sentencia.get());

                if (filas.length > 500) {

                    throw new Error(

                        "La consulta devuelve demasiados " +
                        "resultados. Reduce la búsqueda."
                    );
                }
            }

            return {

                correcto: true,

                resultados: [

                    {
                        columns: columnas,
                        values: filas
                    }
                ],

                filasAfectadas: 0,

                error: null
            };

        } catch (error) {

            return {

                correcto: false,

                resultados: [],

                filasAfectadas: 0,

                error: error.message
            };

        } finally {

            sentencia?.free();

            copia?.close();
        }
    }
});


// ==========================================
// PROTEGER LA BASE DE DATOS DE DANTE
// ==========================================

const ejecutarDatabaseOriginal =
    Database.ejecutar.bind(Database);

Database.ejecutar = async function(mision, codigoSQL) {

    if (mision === "dante") {

        return await this.ejecutarConsulta(

            mision,

            codigoSQL
        );
    }

    return await ejecutarDatabaseOriginal(

        mision,

        codigoSQL
    );
};

// ==========================================
// VICTORIA - ENTORNO DE MODIFICACION SEGURO
// ==========================================

Object.assign(Database, {

    async copiarBase(mision) {

        const original = await this.obtenerBase(mision);

        const datos = original.export();

        original.run("PRAGMA foreign_keys = ON;");

        const copia = new this.SQL.Database(datos);

        copia.run("PRAGMA foreign_keys = ON;");

        return copia;
    },


    async probarModificacion(mision, codigoSQL) {

        let copia = null;

        try {

            if (
                typeof codigoSQL !== "string" ||
                !codigoSQL.trim()
            ) {

                throw new Error(
                    "Introduce una instrucción SQL."
                );
            }

            copia = await this.copiarBase(mision);

            const resultados = copia.exec(codigoSQL);

            const integridad = copia.exec(
                "PRAGMA foreign_key_check;"
            );

            if (
                integridad.some(
                    resultado => resultado.values.length > 0
                )
            ) {

                throw new Error(
                    "La operación ha provocado un error " +
                    "de integridad referencial."
                );
            }

            return {

                correcto: true,

                resultados,

                filasAfectadas: copia.getRowsModified(),

                estado: this.obtenerEstadoVictoria(copia),

                error: null
            };

        } catch (error) {

            return {

                correcto: false,

                resultados: [],

                filasAfectadas: 0,

                estado: null,

                error: error.message
            };

        } finally {

            if (copia) {

                copia.close();
            }
        }
    },


    obtenerEstadoVictoria(db) {

        const tablas = [

            "jugadores",

            "vehiculos",

            "garaje",

            "propiedades",

            "negocios"
        ];

        const estado = {};

        tablas.forEach(tabla => {

            const resultados = db.exec(

                `SELECT * FROM "${tabla}";`
            );

            estado[tabla] = this.convertirResultados(
                resultados
            );
        });

        return estado;
    }
});
// ==========================================
// VICTORIA - EJECUCION EN ENTORNO DE PRUEBAS
// ==========================================

const ejecutarAntesDeVictoria =
    Database.ejecutar.bind(Database);

Database.ejecutar = async function(mision, codigoSQL) {

    if (mision === "victoria") {

        return this.probarModificacion(
            mision,
            codigoSQL
        );
    }

    return ejecutarAntesDeVictoria(
        mision,
        codigoSQL
    );
};

// ==========================================
// APLICAR UNA MODIFICACION VALIDADA
// ==========================================

Database.aplicarModificacionVictoria =
    async function(codigoSQL) {

        const copia = await this.copiarBase("victoria");

        try {

            this.ejecutarVictoriaSeguro(copia, codigoSQL);

            const errores = copia.exec(
                "PRAGMA foreign_key_check;"
            );

            if (errores.some(r => r.values.length > 0)) {

                throw new Error(
                    "Error de integridad referencial."
                );
            }

            const datos = copia.export();

            const nueva = new this.SQL.Database(datos);

            nueva.run("PRAGMA foreign_keys = ON;");

            const anterior =
                await this.obtenerBase("victoria");

            this.bases.set(
                "victoria",
                Promise.resolve(nueva)
            );

            anterior.close();

            return this.obtenerEstadoVictoria(nueva);

        } finally {

            copia.close();
        }
    };

    // ==========================================
// VICTORIA - RECUPERAR ESTADO DE LA PARTIDA
// ==========================================

Database.restaurarVictoria = async function() {

    const db = await this.reiniciar("victoria");

    if (!partida) return db;

    const retos = VictoriaGame.retos;

    for (let id = 1; id <= 5; id++) {

        const completado =
            partida.retosCompletados.includes(
                `victoria-${id}`
            );

        if (completado && retos[id]?.solucion) {

            db.exec(retos[id].solucion);

            VictoriaGame.resultados[id] =
                this.obtenerEstadoVictoria(db);
        }
    }

    return db;
};

// ==========================================
// VICTORIA - CONTROL DE TRANSACCIONES
// ==========================================

Database.ejecutarVictoriaSeguro = function(db, codigo) {

    const resultados = [];

    const cambiosAntes =
        db.exec("SELECT total_changes();")[0].values[0][0];

    let transaccion = false;

    try {

        for (const sentencia of db.iterateStatements(codigo)) {

            const sql = sentencia.getSQL()
                .replace(/--[^\n]*/g, "")
                .replace(/\/\*[\s\S]*?\*\//g, "")
                .trim();

            if (!sql) continue;

            const operacion =
                sql.match(/^[a-z]+/i)?.[0].toUpperCase();

            const permitidas = [
                "SELECT",
                "INSERT",
                "UPDATE",
                "DELETE",
                "BEGIN",
                "COMMIT",
                "ROLLBACK"
            ];

            if (!permitidas.includes(operacion)) {
                throw new Error(
                    "Instrucción no permitida en esta misión."
                );
            }

            if (
                operacion === "ROLLBACK" &&
                /\bTO\b/i.test(sql)
            ) {
                throw new Error(
                    "Utiliza ROLLBACK sin puntos de guardado."
                );
            }

            const filas = [];

            while (sentencia.step()) {
                filas.push(sentencia.get());
            }

            const columnas = sentencia.getColumnNames();

            if (columnas.length) {
                resultados.push({
                    columns: columnas,
                    values: filas
                });
            }

            if (operacion === "BEGIN") {
                transaccion = true;
            }

            if (
                operacion === "COMMIT" ||
                operacion === "ROLLBACK"
            ) {
                transaccion = false;
            }
        }

        if (transaccion) {
            throw new Error(
                "La transacción está incompleta. " +
                "Debes finalizarla con COMMIT o ROLLBACK."
            );
        }

        const integridad =
            db.exec("PRAGMA foreign_key_check;");

        if (integridad.some(r => r.values.length > 0)) {
            throw new Error(
                "Error de integridad referencial."
            );
        }

        const cambiosDespues =
            db.exec("SELECT total_changes();")[0].values[0][0];

        return {
            resultados,
            filasAfectadas: cambiosDespues - cambiosAntes
        };

    } catch (error) {

        try {
            db.run("ROLLBACK;");
        } catch {}

        throw error;
    }
};

// ==========================================
// VICTORIA - PRUEBAS SQL SEGURAS
// ==========================================

Database.probarModificacion = async function(mision, codigoSQL) {

    let copia = null;

    try {

        if (!codigoSQL?.trim()) {
            throw new Error("Introduce una instrucción SQL.");
        }

        copia = await this.copiarBase(mision);

        const ejecucion =
            this.ejecutarVictoriaSeguro(copia, codigoSQL);

        return {
            correcto: true,
            resultados: ejecucion.resultados,
            filasAfectadas: ejecucion.filasAfectadas,
            estado: this.obtenerEstadoVictoria(copia),
            error: null
        };

    } catch (error) {

        return {
            correcto: false,
            resultados: [],
            filasAfectadas: 0,
            estado: null,
            error: error.message
        };

    } finally {

        if (copia) copia.close();
    }
};