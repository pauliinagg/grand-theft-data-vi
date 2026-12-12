
// ==========================================
// GRAND THEFT DATA VI
// SQLPEDIA - BIBLIOTECA DE CONOCIMIENTOS
// ==========================================

const SQLpedia = {

    unidades: [

        {
            id: 1,
            personaje: "Lucía",
            titulo: "Creación de bases de datos",
            icono: "🔧",
            color: "#ff329d",
            lecciones: [1, 2, 3, 4, 5]
        },

        {
            id: 2,
            personaje: "Dante",
            titulo: "Consultas SQL",
            icono: "🏎️",
            color: "#00e5ff",
            lecciones: [6, 7, 8, 9, 10]
        },

        {
            id: 3,
            personaje: "Victoria",
            titulo: "Manipulación de datos",
            icono: "💎",
            color: "#ffc857",
            lecciones: [11, 12, 13, 14, 15]
        }
    ],


    // ======================================
    // CONTENIDOS EDUCATIVOS
    // ======================================

    lecciones: [

        {
            id: 1,

            titulo: "Tablas, campos y registros",

            explicacion:
                "Una base de datos relacional organiza " +
                "la información mediante tablas. Cada " +
                "columna representa un campo y cada " +
                "fila representa un registro.",

            conceptos: [
                "Tabla: conjunto de datos relacionados.",
                "Campo: característica de una entidad.",
                "Registro: fila con los datos de una entidad."
            ],

            codigo: `Tabla: clientes

id_cliente | nombre | telefono
-----------|--------|----------
1          | Alex   | 555-0101
2          | Sofia  | 555-0102`,

            consejo:
                "Agrupa los datos según la entidad " +
                "a la que pertenecen."
        },


        {
            id: 2,

            titulo: "Tipos de datos",

            explicacion:
                "Los tipos de datos indican qué clase " +
                "de información almacena cada campo.",

            conceptos: [
                "INTEGER: números enteros.",
                "VARCHAR: cadenas de texto.",
                "DECIMAL: valores numéricos decimales.",
                "DATE: fechas."
            ],

            codigo: `id_cliente INTEGER
nombre VARCHAR(100)
telefono VARCHAR(20)
coste DECIMAL(10,2)
fecha DATE`,

            consejo:
                "Un teléfono no es una cantidad numérica. " +
                "Es mejor almacenarlo como texto. SQLite " +
                "utiliza afinidades de tipos y no aplica " +
                "automáticamente todos los límites de " +
                "VARCHAR o DECIMAL."
        },


        {
            id: 3,

            titulo: "Claves primarias y foráneas",

            explicacion:
                "Una clave primaria identifica de forma " +
                "única cada registro. Una clave foránea " +
                "permite relacionar una tabla con otra.",

            conceptos: [
                "PRIMARY KEY: identificador único.",
                "FOREIGN KEY: referencia a otra tabla.",
                "REFERENCES: indica la tabla y columna referenciadas."
            ],

            codigo: `CREATE TABLE pedidos (
    id_pedido INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL,

    FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente)
);`,

            consejo:
                "Una clave foránea debe hacer referencia " +
                "a un registro válido, salvo que admita NULL."
        },


        {
            id: 4,

            titulo: "Relaciones y restricciones",

            explicacion:
                "Las relaciones conectan entidades. " +
                "Las restricciones ayudan a garantizar " +
                "que los datos sean válidos.",

            conceptos: [
                "1:1: relación uno a uno.",
                "1:N: relación uno a muchos.",
                "N:M: relación muchos a muchos.",
                "NOT NULL: valor obligatorio.",
                "UNIQUE: valor no repetido.",
                "CHECK: condición que debe cumplirse."
            ],

            codigo: `matricula VARCHAR(10) UNIQUE NOT NULL

precio DECIMAL(10,2) NOT NULL
    CHECK (precio >= 0)`,

            consejo:
                "Una relación N:M suele resolverse " +
                "mediante una tabla intermedia."
        },


        {
            id: 5,

            titulo: "CREATE TABLE",

            explicacion:
                "CREATE TABLE permite crear una tabla " +
                "definiendo sus campos, tipos de datos " +
                "y restricciones.",

            conceptos: [
                "Indica el nombre de la tabla.",
                "Define las columnas y sus tipos.",
                "Establece las claves y restricciones."
            ],

            codigo: `CREATE TABLE productos (
    id_producto INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2)
        CHECK (precio >= 0)
);`,

            consejo:
                "Si existen claves foráneas, crea primero " +
                "las tablas referenciadas."
        },


        {
            id: 6,

            titulo: "SELECT y FROM",

            explicacion:
                "SELECT permite recuperar información " +
                "de una base de datos. FROM indica " +
                "la tabla que queremos consultar.",

            conceptos: [
                "SELECT *: recupera todas las columnas.",
                "SELECT columna: recupera campos concretos.",
                "FROM: indica la tabla de origen."
            ],

            codigo: `SELECT nombre, telefono
FROM clientes;`,

            consejo:
                "Selecciona únicamente las columnas " +
                "que necesites para resolver el problema."
        },


        {
            id: 7,

            titulo: "WHERE y operadores lógicos",

            explicacion:
                "WHERE permite filtrar los registros " +
                "que cumplen determinadas condiciones.",

            conceptos: [
                "AND: deben cumplirse ambas condiciones.",
                "OR: debe cumplirse al menos una.",
                "NOT: niega una condición.",
                "IS NULL: comprueba valores nulos.",
                "=, <>, >, <, >=, <=: comparaciones."
            ],

            codigo: `SELECT *
FROM vehiculos
WHERE precio < 100000
AND estado = 'Disponible';`,

            consejo:
                "Utiliza paréntesis cuando combines " +
                "AND y OR para evitar ambigüedades."
        },


        {
            id: 8,

            titulo: "ORDER BY",

            explicacion:
                "ORDER BY permite ordenar los resultados " +
                "de una consulta según una o varias columnas.",

            conceptos: [
                "ASC: orden ascendente.",
                "DESC: orden descendente.",
                "ASC es el orden predeterminado."
            ],

            codigo: `SELECT nombre
FROM clientes
ORDER BY nombre ASC;`,

            consejo:
                "Puedes ordenar por varias columnas " +
                "separándolas mediante comas."
        },


        {
            id: 9,

            titulo: "INNER JOIN",

            explicacion:
                "INNER JOIN combina registros de varias " +
                "tablas cuando cumplen una condición " +
                "de unión.",

            conceptos: [
                "JOIN: combina tablas.",
                "ON: establece la condición de unión.",
                "Los alias permiten abreviar nombres."
            ],

            codigo: `SELECT c.nombre, v.importe
FROM clientes AS c
INNER JOIN ventas AS v
    ON c.id_cliente = v.id_cliente;`,

            consejo:
                "Comprueba qué campos relacionan las " +
                "tablas antes de realizar la unión."
        },


        {
            id: 10,

            titulo: "Funciones de agregación",

            explicacion:
                "Las funciones de agregación permiten " +
                "resumir conjuntos de registros y obtener " +
                "información estadística.",

            conceptos: [
                "COUNT(*): cuenta registros.",
                "SUM(): suma valores.",
                "AVG(): calcula la media.",
                "MIN(): obtiene el mínimo.",
                "MAX(): obtiene el máximo.",
                "GROUP BY: agrupa registros."
            ],

            codigo: `SELECT estado,
       COUNT(*) AS cantidad,
       AVG(precio) AS precio_medio
FROM vehiculos
GROUP BY estado;`,

            consejo:
                "Utiliza GROUP BY cuando necesites " +
                "obtener resultados separados por categorías."
        },


        {
            id: 11,

            titulo: "INSERT INTO",

            explicacion:
                "INSERT INTO permite añadir nuevos " +
                "registros a una tabla.",

            conceptos: [
                "Indica la tabla de destino.",
                "Especifica las columnas.",
                "VALUES contiene los nuevos valores."
            ],

            codigo: `INSERT INTO clientes
    (nombre, telefono, email)
VALUES
    ('Taylor', '555-0199',
     'taylor@example.com');`,

            consejo:
                "El orden de los valores debe coincidir " +
                "con el orden de las columnas indicadas."
        },


        {
            id: 12,

            titulo: "UPDATE",

            explicacion:
                "UPDATE modifica los valores de " +
                "registros que ya existen.",

            conceptos: [
                "UPDATE: indica la tabla.",
                "SET: establece los nuevos valores.",
                "WHERE: selecciona los registros afectados."
            ],

            codigo: `UPDATE garaje
SET color = 'Azul'
WHERE id_garaje = 3;`,

            consejo:
                "Sin WHERE, UPDATE puede modificar " +
                "todos los registros de la tabla."
        },


        {
            id: 13,

            titulo: "DELETE",

            explicacion:
                "DELETE permite eliminar registros " +
                "de una tabla.",

            conceptos: [
                "DELETE FROM: indica la tabla.",
                "WHERE: selecciona los registros.",
                "No elimina la estructura de la tabla."
            ],

            codigo: `DELETE FROM garaje
WHERE id_garaje = 4;`,

            consejo:
                "Antes de eliminar registros, ejecuta " +
                "un SELECT con la misma condición WHERE " +
                "para comprobar cuáles serán afectados."
        },


        {
            id: 14,

            titulo: "Integridad de los datos",

            explicacion:
                "La integridad garantiza que los datos " +
                "respeten las reglas definidas en la " +
                "base de datos.",

            conceptos: [
                "Integridad de entidad: claves válidas.",
                "Integridad referencial: relaciones válidas.",
                "Integridad de dominio: valores permitidos."
            ],

            codigo: `PRAGMA foreign_keys = ON;

PRAGMA foreign_key_check;`,

            consejo:
                "No desactives las restricciones para " +
                "evitar un error. Identifica y corrige " +
                "el dato que lo está provocando."
        },


        {
            id: 15,

            titulo: "Transacciones",

            explicacion:
                "Una transacción agrupa operaciones " +
                "que deben completarse conjuntamente.",

            conceptos: [
                "BEGIN TRANSACTION: inicia la transacción.",
                "COMMIT: confirma los cambios.",
                "ROLLBACK: deshace los cambios no confirmados."
            ],

            codigo: `BEGIN TRANSACTION;

UPDATE jugadores
SET saldo = saldo - 500
WHERE id_jugador = 2;

UPDATE jugadores
SET saldo = saldo + 500
WHERE id_jugador = 3;

COMMIT;

-- Si ocurre un error antes de COMMIT,
-- ejecutar ROLLBACK en su lugar.`,

            consejo:
                "Si una operación falla, comprueba el " +
                "estado de la transacción y utiliza " +
                "ROLLBACK cuando corresponda."
        }
    ],


    // ======================================
    // ESCAPAR TEXTO PARA MOSTRAR CODIGO
    // ======================================

    escapar(texto) {

        return String(texto)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");
    },


    // ======================================
    // COMPROBAR PROGRESO
    // ======================================

    estaCompletada(id) {

        return partida.leccionesCompletadas
            .includes(id);
    },


    // ======================================
    // MOSTRAR BIBLIOTECA
    // ======================================

    mostrarInicio() {

        const total = this.lecciones.length;

        const completadas = this.lecciones.filter(
            leccion => this.estaCompletada(leccion.id)
        ).length;

        const porcentaje = Math.round(
            completadas / total * 100
        );

        Phone.titulo.textContent = "SQLpedia";

        Phone.contenido.innerHTML = `

            <div class="sqlpedia-portada">

                <span>📚</span>

                <h3>SQLPEDIA</h3>

                <p>
                    Tu guía de supervivencia
                    en Vice City.
                </p>

            </div>

            <div class="phone-card">

                <small>PROGRESO DE APRENDIZAJE</small>

                <h3>${completadas} / ${total}</h3>

                <div class="sqlpedia-barra">

                    <div style="width:${porcentaje}%">
                    </div>

                </div>

                <p>${porcentaje}% consultado</p>

            </div>

            ${this.unidades.map(unidad => {

                const progreso = unidad.lecciones
                    .filter(id => this.estaCompletada(id))
                    .length;

                return `

                    <button class="sqlpedia-unidad"
                            data-unidad="${unidad.id}"
                            style="--unidad-color:
                                ${unidad.color}">

                        <span class="sqlpedia-icono">
                            ${unidad.icono}
                        </span>

                        <span class="sqlpedia-unidad-info">

                            <small>
                                UNIDAD 0${unidad.id}
                                · ${unidad.personaje}
                            </small>

                            <strong>
                                ${unidad.titulo}
                            </strong>

                            <small>
                                ${progreso}/5 lecciones
                            </small>

                        </span>

                        <span>›</span>

                    </button>

                `;

            }).join("")}

        `;

        Phone.contenido
            .querySelectorAll("[data-unidad]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.mostrarUnidad(
                        Number(boton.dataset.unidad)
                    );
                });
            });

        Phone.dialogo.scrollTop = 0;
    },


    // ======================================
    // MOSTRAR UNIDAD
    // ======================================

    mostrarUnidad(id) {

        const unidad = this.unidades.find(
            u => u.id === id
        );

        if (!unidad) return;

        Phone.titulo.textContent =
            `Unidad 0${unidad.id}`;

        Phone.contenido.innerHTML = `

            <button class="sqlpedia-volver"
                    id="sqlpedia-volver-inicio">

                ‹ Biblioteca

            </button>

            <div class="sqlpedia-cabecera-unidad"
                 style="--unidad-color:${unidad.color}">

                <span>${unidad.icono}</span>

                <h3>${unidad.titulo}</h3>

                <p>${unidad.personaje}</p>

            </div>

            ${unidad.lecciones.map(idLeccion => {

                const leccion = this.lecciones.find(
                    l => l.id === idLeccion
                );

                const completada =
                    this.estaCompletada(idLeccion);

                return `

                    <button class="sqlpedia-leccion"
                            data-leccion="${idLeccion}">

                        <span class="sqlpedia-numero">

                            ${String(idLeccion)
                                .padStart(2, "0")}

                        </span>

                        <strong>
                            ${leccion.titulo}
                        </strong>

                        <span>
                            ${completada ? "✓" : "›"}
                        </span>

                    </button>

                `;

            }).join("")}

        `;

        document.getElementById(
            "sqlpedia-volver-inicio"
        ).addEventListener("click", () => {

            this.mostrarInicio();
        });

        Phone.contenido
            .querySelectorAll("[data-leccion]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.mostrarLeccion(
                        Number(boton.dataset.leccion)
                    );
                });
            });

        Phone.dialogo.scrollTop = 0;
    },


    // ======================================
    // MOSTRAR LECCION
    // ======================================

    mostrarLeccion(id) {

        const leccion = this.lecciones.find(
            l => l.id === id
        );

        const unidad = this.unidades.find(
            u => u.lecciones.includes(id)
        );

        if (!leccion || !unidad) return;

        const completada = this.estaCompletada(id);

        Phone.titulo.textContent =
            `Lección ${String(id).padStart(2, "0")}`;

        Phone.contenido.innerHTML = `

            <button class="sqlpedia-volver"
                    id="sqlpedia-volver-unidad">

                ‹ Unidad ${unidad.id}

            </button>

            <article class="sqlpedia-articulo">

                <small style="color:${unidad.color}">
                    ${unidad.personaje.toUpperCase()}
                    · SQLPEDIA
                </small>

                <h3>${leccion.titulo}</h3>

                <p>${leccion.explicacion}</p>

                <h4>CONCEPTOS CLAVE</h4>

                <ul>

                    ${leccion.conceptos.map(c => `

                        <li>${this.escapar(c)}</li>

                    `).join("")}

                </ul>

                <h4>EJEMPLO</h4>

                <pre class="sqlpedia-codigo"><code>${
                    this.escapar(leccion.codigo)
                }</code></pre>

                <div class="sqlpedia-consejo">

                    <strong>💡 CONSEJO PRO</strong>

                    <p>${leccion.consejo}</p>

                </div>

                <button id="sqlpedia-completar"
                        class="phone-accion
                        ${completada
                            ? "sqlpedia-completada"
                            : ""}">

                    ${completada
                        ? "✓ LECCIÓN CONSULTADA"
                        : "MARCAR COMO CONSULTADA"}

                </button>

                <div class="sqlpedia-navegacion">

                    ${id > 1 ? `

                        <button data-ir-leccion="${id - 1}">
                            ‹ Anterior
                        </button>

                    ` : "<span></span>"}

                    ${id < 15 ? `

                        <button data-ir-leccion="${id + 1}">
                            Siguiente ›
                        </button>

                    ` : "<span></span>"}

                </div>

            </article>

        `;

        document.getElementById(
            "sqlpedia-volver-unidad"
        ).addEventListener("click", () => {

            this.mostrarUnidad(unidad.id);
        });

        document.getElementById(
            "sqlpedia-completar"
        ).addEventListener("click", () => {

            this.completarLeccion(id);
        });

        Phone.contenido
            .querySelectorAll("[data-ir-leccion]")
            .forEach(boton => {

                boton.addEventListener("click", () => {

                    this.mostrarLeccion(
                        Number(boton.dataset.irLeccion)
                    );
                });
            });

        Phone.dialogo.scrollTop = 0;
    },


    // ======================================
    // GUARDAR LECCION CONSULTADA
    // ======================================

    completarLeccion(id) {

        if (!this.estaCompletada(id)) {

            partida.leccionesCompletadas.push(id);

            Progress.guardar(partida);
        }

        const boton = document.getElementById(
            "sqlpedia-completar"
        );

        boton.textContent = "✓ LECCIÓN CONSULTADA";

        boton.classList.add("sqlpedia-completada");
    }
};
