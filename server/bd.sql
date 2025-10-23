CREATE TABLE persona (
    ci INT PRIMARY KEY,
    paterno VARCHAR(50),
    materno VARCHAR(50),
    nombre VARCHAR(50),
    fecha_nac DATE,
    sexo VARCHAR(10),
    telefono VARCHAR(20),
    direccion VARCHAR(100)
);

CREATE TABLE cliente (
    ci_cliente INT PRIMARY KEY,
    categoria VARCHAR(30),
    fecha_registro DATE,
    FOREIGN KEY (ci_cliente) REFERENCES persona(ci)
);

CREATE TABLE propietario (
    ci_propietario INT PRIMARY KEY,
    nroLicencia VARCHAR(20),
    FOREIGN KEY (ci_propietario) REFERENCES persona(ci)
);

CREATE TABLE proveedor (
    ci_proveedor INT PRIMARY KEY,
    razon_social VARCHAR(100),
    tipo VARCHAR(50),
    FOREIGN KEY (ci_proveedor) REFERENCES persona(ci)
);

CREATE TABLE empleado (
    ci_empleado INT PRIMARY KEY,
    estado VARCHAR(20),
    FOREIGN KEY (ci_empleado) REFERENCES persona(ci)
);

CREATE TABLE piso (
    nro_piso INT PRIMARY KEY,
    area INT,
    servicio VARCHAR(50)
);

CREATE TABLE sector (
    cod_sector INT PRIMARY KEY,
    nombre_s VARCHAR(50),
    tipo VARCHAR(50),
    descripcion VARCHAR(100),
    ubicacion VARCHAR(100),
    nro_piso INT,
    CONSTRAINT fk_sector_piso FOREIGN KEY (nro_piso)
        REFERENCES piso(nro_piso)
);

CREATE TABLE puesto (
    nropuesto INT PRIMARY KEY,
    nombre VARCHAR(50),
    area VARCHAR(50),
    fecha_registro DATE,
    ci_propietario INT,
    cod_sector INT,
    CONSTRAINT fk_puesto_propietario FOREIGN KEY (ci_propietario)
        REFERENCES propietario(ci_propietario),
    CONSTRAINT fk_puesto_sector FOREIGN KEY (cod_sector)
        REFERENCES sector(cod_sector)
);

CREATE TABLE producto (
    cod_producto INT PRIMARY KEY,
    nombre VARCHAR(50),
    precio_venta DECIMAL(10,2),
    descripcion VARCHAR(100),
    marca VARCHAR(50),
    categoria VARCHAR(50),
    unid_medida VARCHAR(20),
    fecha_venc DATE
);

CREATE TABLE pedido (
    cod_pedido INT PRIMARY KEY,
    fecha DATE,
    ci_cliente INT,
    nropuesto INT,
    CONSTRAINT fk_pedido_cliente FOREIGN KEY (ci_cliente)
        REFERENCES cliente(ci_cliente),
    CONSTRAINT fk_pedido_puesto FOREIGN KEY (nropuesto)
        REFERENCES puesto(nropuesto)
);

CREATE TABLE expende (
    nropuesto INT,
    cod_producto INT,
    stock INT,
    PRIMARY KEY (nropuesto, cod_producto),
    CONSTRAINT fk_expende_puesto FOREIGN KEY (nropuesto)
        REFERENCES puesto(nropuesto),
    CONSTRAINT fk_expende_producto FOREIGN KEY (cod_producto)
        REFERENCES producto(cod_producto)
);

CREATE TABLE provee (
    cod_producto INT,
    ci_proveedor INT,
    precio_adquisicion DECIMAL(10,2),
    cantidad INT,
    fecha_entrega DATE,
    PRIMARY KEY (cod_producto, ci_proveedor),
    CONSTRAINT fk_provee_producto FOREIGN KEY (cod_producto)
        REFERENCES producto(cod_producto),
    CONSTRAINT fk_provee_proveedor FOREIGN KEY (ci_proveedor)
        REFERENCES proveedor(ci_proveedor)
);

CREATE TABLE contiene (
    cod_producto INT,
    cod_pedido INT,
    cantidad INT,
    PRIMARY KEY (cod_producto, cod_pedido),
    CONSTRAINT fk_contiene_producto FOREIGN KEY (cod_producto)
        REFERENCES producto(cod_producto),
    CONSTRAINT fk_contiene_pedido FOREIGN KEY (cod_pedido)
        REFERENCES pedido(cod_pedido)
);

CREATE TABLE trabaja (
    nropuesto INT,
    ci_empleado INT,
    fecha DATE,
    salario DECIMAL(10,2),
    rol VARCHAR(50),
    horario VARCHAR(50),
    PRIMARY KEY (nropuesto, ci_empleado),
    CONSTRAINT fk_trabaja_puesto FOREIGN KEY (nropuesto)
        REFERENCES puesto(nropuesto),
    CONSTRAINT fk_trabaja_empleado FOREIGN KEY (ci_empleado)
        REFERENCES empleado(ci_empleado)
);

CREATE TABLE emplea (
    ci_propietario INT,
    ci_empleado INT,
    fecha_contratacion DATE,
    PRIMARY KEY (ci_propietario, ci_empleado),
    CONSTRAINT fk_emplea_propietario FOREIGN KEY (ci_propietario)
        REFERENCES propietario(ci_propietario),
    CONSTRAINT fk_emplea_empleado FOREIGN KEY (ci_empleado)
        REFERENCES empleado(ci_empleado)
);
