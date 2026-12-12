
-- ==========================================
-- GRAND THEFT DATA VI
-- MISION 3: DOMINA VICE CITY
-- VICTORIA ENTERPRISES
-- ==========================================

PRAGMA foreign_keys = ON;

BEGIN TRANSACTION;

-- ==========================================
-- JUGADORES
-- ==========================================

CREATE TABLE jugadores (
    id_jugador INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    saldo DECIMAL(12,2) NOT NULL DEFAULT 0
        CHECK (saldo >= 0)
);

-- ==========================================
-- VEHICULOS
-- ==========================================

CREATE TABLE vehiculos (
    id_vehiculo INTEGER PRIMARY KEY,
    modelo VARCHAR(50) NOT NULL,
    marca VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL
        CHECK (precio >= 0)
);

-- ==========================================
-- GARAJE
-- ==========================================

CREATE TABLE garaje (
    id_garaje INTEGER PRIMARY KEY,
    id_jugador INTEGER NOT NULL,
    id_vehiculo INTEGER NOT NULL,
    color VARCHAR(30) NOT NULL,

    UNIQUE (id_jugador, id_vehiculo),

    FOREIGN KEY (id_jugador)
        REFERENCES jugadores(id_jugador),

    FOREIGN KEY (id_vehiculo)
        REFERENCES vehiculos(id_vehiculo)
);

-- ==========================================
-- PROPIEDADES
-- ==========================================

CREATE TABLE propiedades (
    id_propiedad INTEGER PRIMARY KEY,
    id_jugador INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(12,2) NOT NULL
        CHECK (precio >= 0),

    estado VARCHAR(30) NOT NULL
        CHECK (
            estado IN (
                'En propiedad',
                'En alquiler',
                'En venta'
            )
        ),

    FOREIGN KEY (id_jugador)
        REFERENCES jugadores(id_jugador)
);

-- ==========================================
-- NEGOCIOS
-- ==========================================

CREATE TABLE negocios (
    id_negocio INTEGER PRIMARY KEY,
    id_jugador INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    ingresos DECIMAL(12,2) NOT NULL DEFAULT 0
        CHECK (ingresos >= 0),

    FOREIGN KEY (id_jugador)
        REFERENCES jugadores(id_jugador)
);

-- ==========================================
-- DATOS INICIALES
-- ==========================================

INSERT INTO jugadores VALUES
(1, 'Magnate de Vice City', 10000),
(2, 'Alex Morgan', 7500),
(3, 'Sofia Rivera', 12000);

INSERT INTO vehiculos (
    id_vehiculo,
    modelo,
    marca,
    precio
)
VALUES
    (1, '911 GT3', 'Porsche', 95000),
    (2, 'Golf GTI', 'Volkswagen', 18000),
    (3, 'Aventador', 'Lamborghini', 250000),
    (4, 'Mustang GT', 'Ford', 65000),
    (5, '488 GTB', 'Ferrari', 185000),
    (6, 'M3', 'BMW', 140000);

INSERT INTO garaje (
    id_garaje,
    id_jugador,
    id_vehiculo,
    color
)
VALUES
    (1, 1, 1, 'Rosa'),
    (2, 1, 2, 'Rojo'),
    (3, 2, 4, 'Azul'),
    (4, 3, 6, 'Gris');

INSERT INTO propiedades VALUES
(2, 2, 'Downtown Studio', 90000, 'En propiedad'),
(3, 3, 'Vice Beach Penthouse', 450000, 'En alquiler');

INSERT INTO negocios VALUES
(2, 2, 'Downtown Electronics', 3500),
(3, 3, 'Vice Beach Club', 8200);

COMMIT;
