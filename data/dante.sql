
-- ==========================================
-- GRAND THEFT DATA VI
-- MISION 2: VICE CITY INTELLIGENCE
-- DANTE MOTORS
-- ==========================================

PRAGMA foreign_keys = ON;

BEGIN TRANSACTION;

-- ==========================================
-- TABLAS
-- ==========================================

CREATE TABLE clientes (
    id_cliente INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(150) UNIQUE
);

CREATE TABLE concesionarios (
    id_concesionario INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    distrito VARCHAR(100) NOT NULL
);

CREATE TABLE vehiculos (
    id_vehiculo INTEGER PRIMARY KEY,
    id_concesionario INTEGER NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    marca VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL
        CHECK (precio >= 0),
    velocidad INTEGER NOT NULL
        CHECK (velocidad > 0),
    estado VARCHAR(30) NOT NULL
        CHECK (estado IN ('Disponible', 'Reservado')),
    color VARCHAR(30) NOT NULL,

    FOREIGN KEY (id_concesionario)
        REFERENCES concesionarios(id_concesionario)
);

CREATE TABLE ventas (
    id_venta INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL,
    id_vehiculo INTEGER NOT NULL,
    fecha DATE NOT NULL,
    importe DECIMAL(10,2) NOT NULL
        CHECK (importe > 0),

    FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente),

    FOREIGN KEY (id_vehiculo)
        REFERENCES vehiculos(id_vehiculo)
);

-- ==========================================
-- CLIENTES
-- ==========================================

INSERT INTO clientes VALUES
(1, 'Alex Morgan', '555-0101', 'alex@example.com'),
(2, 'Sofia Rivera', '555-0102', 'sofia@example.com'),
(3, 'Lucas Bennett', '555-0103', 'lucas@example.com'),
(4, 'Isabella Cruz', '555-0104', 'isabella@example.com'),
(5, 'Daniel Torres', '555-0105', 'daniel@example.com'),
(6, 'Valeria Stone', '555-0106', 'valeria@example.com'),
(7, 'Adrian Vega', '555-0107', 'adrian@example.com'),
(8, 'Mia Carter', '555-0108', 'mia@example.com'),
(9, 'Leo Martinez', '555-0109', 'leo@example.com'),
(10, 'Nina Parker', '555-0110', 'nina@example.com'),
(11, 'Marco Reyes', '555-0111', 'marco@example.com'),
(12, 'Emma Wilson', '555-0112', 'emma@example.com');

-- ==========================================
-- CONCESIONARIOS
-- ==========================================

INSERT INTO concesionarios VALUES
(1, 'Dante Motors Downtown', 'Downtown'),
(2, 'Dante Motors Luxury', 'Vice Beach'),
(3, 'Dante Motors Customs', 'Little Havana');

-- ==========================================
-- CATALOGO DE VEHICULOS
-- ==========================================

INSERT INTO vehiculos (
    id_vehiculo,
    id_concesionario,
    modelo,
    marca,
    precio,
    velocidad,
    estado,
    color
)
VALUES
    (1, 1, '911 GT3', 'Porsche',
     95000, 290, 'Disponible', 'Rosa'),

    (2, 3, 'Golf GTI', 'Volkswagen',
     18000, 160, 'Disponible', 'Rojo'),

    (3, 2, 'Aventador', 'Lamborghini',
     250000, 330, 'Reservado', 'Negro'),

    (4, 3, 'Mustang GT', 'Ford',
     65000, 245, 'Disponible', 'Azul'),

    (5, 2, '488 GTB', 'Ferrari',
     185000, 315, 'Disponible', 'Amarillo'),

    (6, 1, 'M3', 'BMW',
     140000, 295, 'Disponible', 'Gris');
-- ==========================================
-- HISTORIAL DE VENTAS
-- ==========================================

INSERT INTO ventas VALUES
(1, 1, 1, '2026-01-03', 95000),
(2, 2, 3, '2026-01-05', 250000),
(3, 3, 2, '2026-01-08', 18000),
(4, 4, 5, '2026-01-10', 185000),
(5, 5, 4, '2026-01-12', 65000),
(6, 6, 6, '2026-01-15', 140000),
(7, 7, 1, '2026-01-18', 95000),
(8, 8, 3, '2026-01-20', 250000),
(9, 9, 4, '2026-01-23', 65000),
(10, 10, 5, '2026-01-25', 185000),
(11, 11, 2, '2026-01-28', 18000),
(12, 12, 6, '2026-01-30', 140000),
(13, 1, 5, '2026-02-02', 185000),
(14, 2, 1, '2026-02-04', 95000),
(15, 3, 4, '2026-02-07', 65000),
(16, 4, 3, '2026-02-09', 250000),
(17, 5, 2, '2026-02-11', 18000),
(18, 6, 6, '2026-02-14', 140000),
(19, 7, 4, '2026-02-17', 65000),
(20, 8, 5, '2026-02-19', 185000),
(21, 9, 1, '2026-02-21', 95000),
(22, 10, 2, '2026-02-24', 18000),
(23, 11, 6, '2026-02-26', 140000),
(24, 12, 3, '2026-02-28', 250000);

COMMIT;

