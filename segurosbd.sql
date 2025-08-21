	

CREATE DATABASE IdatSeguros;
GO

USE IdatSeguros;
GO

-- ============================================
-- TABLA: Clientes (coincide con Cliente.cs)
-- ============================================
CREATE TABLE dbo.Clientes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NULL,
    Correo NVARCHAR(100) NOT NULL,
    TipoDocumento NVARCHAR(30) NOT NULL,
    NumeroDocumento NVARCHAR(20) NOT NULL
);
GO

-- ============================================
-- TABLA: Vehiculos (incluye Uso y TipoVehiculo)
-- ============================================
CREATE TABLE dbo.Vehiculos (
    IdVehiculo INT IDENTITY(1,1) PRIMARY KEY,
    Placa NVARCHAR(10) NOT NULL CONSTRAINT UQ_Vehiculos_Placa UNIQUE,
    Marca NVARCHAR(50) NULL,
    Modelo NVARCHAR(50) NULL,
    Año INT NULL,
    TipoVehiculo NVARCHAR(20) NULL, -- 'Moto' / 'Vehículo' / 'Camioneta'
    Uso NVARCHAR(50) NULL           -- 'Particular', 'Taxi', 'Carga', etc.
);
GO

-- ============================================
-- TABLA: Planes (incluye TipoVehiculo para filtrar)
-- ============================================
CREATE TABLE dbo.Planes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL,
    Precio DECIMAL(18,2) NOT NULL,
    Cobertura NVARCHAR(300) NULL,
    Imagen NVARCHAR(100) NULL,
    Descripcion NVARCHAR(MAX) NULL,
    TipoVehiculo NVARCHAR(20) NOT NULL -- 'Moto' / 'Vehículo' / 'Camioneta'
);
GO

-- ============================================
-- TABLA: Cotizaciones (antes "Contrato" en algún script)
-- ============================================
CREATE TABLE dbo.Cotizaciones (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    ClienteId INT NOT NULL,
    VehiculoId INT NOT NULL,
    PlanId INT NOT NULL,
    Fecha DATETIME NOT NULL,
    CONSTRAINT FK_Cotizaciones_Clientes FOREIGN KEY (ClienteId) REFERENCES dbo.Clientes(Id) ON DELETE CASCADE,
    CONSTRAINT FK_Cotizaciones_Vehiculos FOREIGN KEY (VehiculoId) REFERENCES dbo.Vehiculos(IdVehiculo) ON DELETE CASCADE,
    CONSTRAINT FK_Cotizaciones_Planes FOREIGN KEY (PlanId) REFERENCES dbo.Planes(Id) ON DELETE CASCADE
);
GO


-- ============================================
-- DATOS DE PRUEBA: Planes (varios por tipo)
-- ============================================
INSERT INTO dbo.Planes (Nombre, Precio, Cobertura, Imagen, Descripcion, TipoVehiculo) VALUES
('Plan Básico ', 50.00, 'Cobertura básica para motos', 'plan_basico.jpg', 'Cubre daños parciales por accidentes menores, asistencia básica en carretera y apoyo en trámites básicos.', 'Moto'),
('Plan Premium ', 90.00, 'Cobertura completa para motos', 'plan_premium.jpg', 'Incluye robo parcial, asistencia médica en caso de accidentes, grúa disponible y cobertura contra daños por terceros.', 'Moto'),
('Plan Full ', 150.00, 'Cobertura Full para motos', 'plan_full.jpg', 'Cobertura total: todo tipo de robos o daños, asistencia médica total, traslado de emergencia, cobertura internacional y vehículo de reemplazo temporal.', 'Moto'),

-- Vehículos (autos)
('Plan Básico ', 120.00, 'Cobertura básica para autos', 'plan_basico.jpg', 'Cobertura contra daños menores, asistencia en carretera, cambio de neumáticos y paso de corriente.', 'Vehículo'),
('Plan Premium ', 200.00, 'Cobertura amplia para autos', 'plan_premium.jpg', 'Incluye robo parcial, daños por desastres naturales, asistencia extendida en viajes y grúa disponible 24/7.', 'Vehículo'),
('Plan Full ', 349.90, 'Cobertura total para autos', 'plan_full.jpg', 'Cobertura integral: daños totales o parciales, robo completo, asistencia médica, vehículo de reemplazo, grúa ilimitada y protección internacional.', 'Vehículo'),

-- Camionetas
('Plan Básico ', 180.00, 'Cobertura básica para camionetas', 'plan_basico.jpg', 'Protección contra daños menores y asistencia básica para camionetas y pickups, incluyendo cambio de neumáticos.', 'Camioneta'),
('Plan Premium ', 280.00, 'Cobertura avanzada para camionetas', 'plan_premium.jpg', 'Cobertura extendida: robo parcial, daños por eventos climáticos, asistencia en viajes y grúa disponible.', 'Camioneta'),
('Plan Full ', 399.90, 'Cobertura total para camionetas', 'plan_full.jpg', 'Cobertura máxima: incluye daños totales o parciales, robo completo, asistencia médica total, grúa ilimitada, vehículo de reemplazo, protección internacional y cobertura de accesorios especiales.', 'Camioneta');


GO

-- ============================================
-- DATOS DE PRUEBA: Vehiculos (9 registros) con TipoVehiculo y Uso
-- ============================================
INSERT INTO dbo.Vehiculos (Placa, Marca, Modelo, Año, TipoVehiculo, Uso) VALUES
('AAA-111', 'Toyota', 'Corolla', 2019, 'Vehículo', 'Particular'),
('BBB-222', 'Hyundai', 'Tucson', 2021, 'Camioneta', 'Particular'),
('CCC-333', 'Kia', 'Rio', 2018, 'Vehículo', 'Taxi'),
('DDD-444', 'Mazda', 'CX-5', 2020, 'Camioneta', 'Particular'),
('EEE-555', 'Chevrolet', 'Spark', 2017, 'Vehículo', 'Particular'),
('FFF-666', 'Nissan', 'Versa', 2019, 'Vehículo', 'Taxi'),
('GGG-777', 'Ford', 'Ranger', 2022, 'Camioneta', 'Carga'),
('HHH-888', 'Honda', 'Civic', 2016, 'Vehículo', 'Particular'),
('III-999', 'Yamaha', 'FZ25', 2023, 'Moto', 'Particular');

GO

-- ============================================
-- FIN del script
-- ============================================