
-- Función 1: 
-- Calcular la edad de un cliente dado su número de cédula de identidad (ci_cliente).
DELIMITER $$

CREATE FUNCTION edadCliente(ci_cliente INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE edad INT;
    SELECT TIMESTAMPDIFF(YEAR, fecha_nac, CURDATE())
    INTO edad
    FROM persona
    WHERE ci = ci_cliente;
    RETURN edad;
END$$



SELECT edadCliente(12345678) AS EdadClienteEjemplo;

DELIMITER ;
-- Función 2:
-- Cantidad de puestos que tiene un propietario dado su número de cédula de identidad (ci_propietario).
DELIMITER $$

CREATE FUNCTION cantidadPuestosPropietario(ciProp INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE cantidad INT;
    SELECT COUNT(*) INTO cantidad
    FROM puesto
    WHERE ci_propietario = ciProp;
    RETURN cantidad;
END$$

DELIMITER ;

SELECT cantidadPuestosPropietario(1) AS CantidadPuestosEjemplo;
-- Función 3:
-- Calcular el promedio de ventas diarias de un puesto.
DELIMITER $$

CREATE FUNCTION promedioVentasDiarias(nropuesto INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE promedio DECIMAL(10,2);

    SELECT SUM(c.cantidad) / COUNT(DISTINCT pe.fecha)
      INTO promedio
      FROM pedido pe
      JOIN contiene c ON pe.cod_pedido = c.cod_pedido
     WHERE pe.nropuesto = nropuesto;

    RETURN IFNULL(promedio, 0);
END$$
DELIMITER ;

SELECT promedioVentasDiarias(24) AS PromedioVentasDiariasEjemplo;


-- Procedimiento almacenado 1:
-- Listar los productos vendidos en una fecha determinada
DELIMITER $$

CREATE PROCEDURE listarProductosPorFecha(
    IN fecha_busqueda DATE
)
BEGIN
    SELECT pr.cod_producto,
           pr.nombre,
           SUM(c.cantidad) AS total_vendido
      FROM pedido pe
      JOIN contiene c ON pe.cod_pedido = c.cod_pedido
      JOIN producto pr ON pr.cod_producto = c.cod_producto
     WHERE pe.fecha = fecha_busqueda
     GROUP BY pr.cod_producto, pr.nombre
     ORDER BY total_vendido DESC;
END$$

DELIMITER ;

CALL listarProductosPorFecha('2023-10-01');
-- Procedimiento almacenado 2:
-- Contar cuántos pedidos hizo un cliente en un rango de fechas
DELIMITER $$

CREATE PROCEDURE contarPedidosCliente(
    IN ci_cliente INT,
    IN fecha_inicio DATE,
    IN fecha_fin DATE,
    OUT total INT
)
BEGIN
    SELECT COUNT(*) 
      INTO total
      FROM pedido
     WHERE pedido.ci_cliente = ci_cliente
       AND pedido.fecha BETWEEN fecha_inicio AND fecha_fin;
END$$

DELIMITER ;

CALL contarPedidosCliente(1, '1999-01-01', '2022-09-29', @totalPedidos);
SELECT @totalPedidos AS TotalPedidosCliente;
-- Procedimiento almacenado 3:
-- Mostrar ingresos totales de un puesto (versión procedural)
DROP PROCEDURE IF EXISTS ingresosTotalesPuesto;
DELIMITER $$

CREATE PROCEDURE ingresosTotalesPuesto(
    IN nropuesto INT,
    OUT total_ingresos DECIMAL(10,2)
)
BEGIN
    SELECT IFNULL(SUM(c.cantidad * p.precio_venta), 0)
      INTO total_ingresos
      FROM pedido pe
      JOIN contiene c ON pe.cod_pedido = c.cod_pedido
      JOIN producto p ON p.cod_producto = c.cod_producto
     WHERE pe.nropuesto = nropuesto;
END$$
DELIMITER ;
Call ingresosTotalesPuesto(24, @answer);
SELECT @answer AS totalIngresos;


-- Cursores
-- Cursores 1:
-- Clasificar puestos según sus ingresos totales
DROP PROCEDURE IF EXISTS clasificarPuestosPorIngresos;
DELIMITER $$

CREATE PROCEDURE clasificarPuestosPorIngresos()
BEGIN

    DECLARE fin INT DEFAULT 0;
    DECLARE v_puesto INT;
    DECLARE v_ingreso DECIMAL(10,2);
    DECLARE v_categoria VARCHAR(20);

    DECLARE cur CURSOR FOR SELECT nropuesto FROM puesto;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;

    DROP TEMPORARY TABLE IF EXISTS tmp_clasificacion;
    CREATE TEMPORARY TABLE tmp_clasificacion (
        nropuesto INT,
        ingreso DECIMAL(10,2),
        categoria VARCHAR(20)
    );

    OPEN cur;

    ciclo: LOOP
        FETCH cur INTO v_puesto;
        IF fin = 1 THEN
            LEAVE ciclo;
        END IF;

        SELECT SUM(p.precio_venta * c.cantidad)
          INTO v_ingreso
          FROM pedido pe
          JOIN contiene c ON pe.cod_pedido = c.cod_pedido
          JOIN producto p ON p.cod_producto = c.cod_producto
         WHERE pe.nropuesto = v_puesto;

        SET v_ingreso = IFNULL(v_ingreso, 0);

        CASE
            WHEN v_ingreso >= 50000 THEN SET v_categoria = 'Excelente';
            WHEN v_ingreso BETWEEN 10000 AND 49999 THEN SET v_categoria = 'Bueno';
            ELSE SET v_categoria = 'Bajo';
        END CASE;

        INSERT INTO tmp_clasificacion (nropuesto, ingreso, categoria)
        VALUES (v_puesto, v_ingreso, v_categoria);
    END LOOP;

    CLOSE cur;

    SELECT * FROM tmp_clasificacion ORDER BY ingreso DESC;

END$$
DELIMITER ;

CALL clasificarPuestosPorIngresos();

-- Cursor 2:
-- Mostrar propietarios y sus puestos y de los puestos los productos que venden
DROP PROCEDURE IF EXISTS listarPropietariosYPuestos;
DELIMITER $$
CREATE PROCEDURE listarPropietariosYPuestos()
BEGIN
    DECLARE fin_prop INT DEFAULT 0;
    DECLARE v_nombre_prop VARCHAR(100);
    DECLARE v_ci_prop INT;

    DECLARE cur_prop CURSOR FOR SELECT p.ci, p.nombre FROM persona p JOIN propietario prop ON p.ci = prop.ci_propietario;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin_prop = 1;

    DROP TEMPORARY TABLE IF EXISTS tmp_reporte;
    CREATE TEMPORARY TABLE tmp_reporte (
        contenido VARCHAR(255)
    );

    OPEN cur_prop;
    ciclo_prop: LOOP
        FETCH cur_prop INTO v_ci_prop, v_nombre_prop;
        IF fin_prop = 1 THEN 
            LEAVE ciclo_prop;
        END IF;
        INSERT INTO tmp_reporte (contenido) VALUES (CONCAT('Propietario: ', v_nombre_prop, ' (CI: ', v_ci_prop, ')'));

        BEGIN

        DECLARE fin_puesto INT DEFAULT 0;
        DECLARE v_nropuesto INT;
        DECLARE cur_puesto CURSOR FOR SELECT nropuesto FROM puesto WHERE ci_propietario = v_ci_prop;
        DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin_puesto = 1;
        OPEN cur_puesto;
        ciclo_puesto: LOOP
        FETCH cur_puesto INTO v_nropuesto;
        IF fin_puesto = 1 THEN 
            LEAVE ciclo_puesto;
        END IF;
        INSERT INTO tmp_reporte (contenido) VALUES (CONCAT('  Puesto Nro: ', v_nropuesto));

        BEGIN 

        DECLARE fin_producto INT DEFAULT 0;
        DECLARE v_nombre_prod VARCHAR(100);
        DECLARE cur_producto CURSOR FOR SELECT nombre FROM expende p JOIN producto pr ON p.cod_producto = pr.cod_producto WHERE p.nropuesto = v_nropuesto; 
        DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin_producto = 1;
        OPEN cur_producto;
        ciclo_producto: LOOP
        FETCH cur_producto INTO v_nombre_prod;
        IF fin_producto = 1 THEN
            LEAVE ciclo_producto;
        END IF;
        INSERT INTO tmp_reporte (contenido) VALUES (CONCAT('    Producto: ', v_nombre_prod));
        END LOOP ciclo_producto;

        CLOSE cur_producto;
        END;

        END LOOP ciclo_puesto;
        CLOSE cur_puesto;
        END;

    END LOOP ciclo_prop;
    CLOSE cur_prop;
    SELECT * FROM tmp_reporte;
END$$
DELIMITER ;

CALL listarPropietariosYPuestos();

-- Cursor 3:
-- Generar reporte de clientes y sus pedidos
DROP PROCEDURE IF EXISTS generarReporteClientes;
DELIMITER $$

CREATE PROCEDURE generarReporteClientes()
BEGIN

    DECLARE fin INT DEFAULT 0;
    DECLARE v_ci_cliente INT;
    DECLARE v_categoria VARCHAR(20);
    DECLARE v_total_pedidos INT DEFAULT 0;

    DECLARE cur CURSOR FOR 
        SELECT ci_cliente, categoria FROM cliente;

    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;

    DROP TEMPORARY TABLE IF EXISTS reporte_clientes_pedidos;
    CREATE TEMPORARY TABLE reporte_clientes_pedidos (
        ci_cliente INT,
        categoria VARCHAR(20),
        total_pedidos INT
    );

    OPEN cur;

    ciclo: LOOP
        FETCH cur INTO v_ci_cliente, v_categoria;
        IF fin = 1 THEN
            LEAVE ciclo;
        END IF;

        SELECT COUNT(*) 
          INTO v_total_pedidos
          FROM pedido
         WHERE ci_cliente = v_ci_cliente;

        INSERT INTO reporte_clientes_pedidos 
        VALUES (v_ci_cliente, v_categoria, v_total_pedidos);
    END LOOP;

    CLOSE cur;

    SELECT * FROM reporte_clientes_pedidos ORDER BY total_pedidos DESC;
END$$

DELIMITER ;

CALL generarReporteClientes();

-- Triggers
-- Trigger 1:
-- Creamos una tabla de auditoría para registrar inserciones en la tabla pedido
CREATE TABLE log_pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cod_pedido INT,
    ci_cliente INT,
    fecha_accion DATETIME,
    mensaje VARCHAR(200)
);
-- Creamos un trigger para auditar inserciones en la tabla pedido
DROP TRIGGER IF EXISTS trg_auditoria_pedido;
DELIMITER $$

CREATE TRIGGER trg_auditoria_pedido
AFTER INSERT ON pedido
FOR EACH ROW
BEGIN
    INSERT INTO log_pedidos (cod_pedido, ci_cliente, fecha_accion, mensaje)
    VALUES (NEW.cod_pedido, NEW.ci_cliente, NOW(),
            CONCAT('Nuevo pedido insertado por cliente ', NEW.ci_cliente));
END$$
DELIMITER ;

-- Insertar un pedido para activar el trigger
INSERT INTO pedido (cod_pedido, ci_cliente, nropuesto, fecha) VALUES (1, 1, 24, '2023-10-01');
-- Trigger 2:
-- Validar que el precio de venta de un producto no sea menor o igual a 0 antes de insertar
DROP TRIGGER IF EXISTS trg_validar_precio_producto;
DELIMITER $$

CREATE TRIGGER trg_validar_precio_producto
BEFORE INSERT ON producto
FOR EACH ROW
BEGIN
    IF NEW.precio_venta <= 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = ' No se puede registrar un producto con precio de venta menor o igual a 0.';
    END IF;
END$$
DELIMITER ;
-- Producto válido
INSERT INTO producto VALUES (1, 'Refresco', 10.50, 'Botella 2L', 'CocaCola', 'Bebida', 'L', '2026-01-01');

-- Producto inválido
INSERT INTO producto VALUES (2, 'Galletas', -5.00, 'Paquete 150g', 'Oreo', 'Snacks', 'g', '2026-01-01');

-- Trigger 3:
-- Actualizar stock en expende después de insertar en contiene
DROP TRIGGER IF EXISTS trg_actualizar_stock;
DELIMITER $$

CREATE TRIGGER trg_actualizar_stock
AFTER INSERT ON contiene
FOR EACH ROW
BEGIN
    UPDATE expende
       SET stock = stock - NEW.cantidad
     WHERE cod_producto = NEW.cod_producto
       AND nropuesto = (SELECT nropuesto FROM pedido WHERE cod_pedido = NEW.cod_pedido);
END$$
DELIMITER ;

-- Insertar en expende y pedido para probar el trigger
INSERT INTO expende (nropuesto, cod_producto, stock) VALUES (24, 1, 100);
INSERT INTO contiene (cod_pedido, cod_producto, cantidad) VALUES (1, 1, 5);
-- Verificar el stock actualizado   
SELECT * FROM expende WHERE nropuesto = 24 AND cod_producto = 1;
