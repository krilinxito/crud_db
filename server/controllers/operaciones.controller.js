const pool = require('../config/db');

const normalizeProcedureResult = (rows) => {
  if (!Array.isArray(rows)) {
    return [];
  }
  if (Array.isArray(rows[0])) {
    return rows[0];
  }
  return rows;
};

const calcularEdadCliente = async (req, res) => {
  const { ci } = req.params;
  if (!ci) {
    return res.status(400).json({ error: 'Debe proporcionar el CI del cliente.' });
  }
  try {
    const [rows] = await pool.query('SELECT edadCliente(?) AS edad', [ci]);
    const edad = rows?.[0]?.edad ?? null;
    res.json({ edad });
  } catch (error) {
    res.status(500).json({ error: 'Error al calcular la edad del cliente.', details: error.message });
  }
};

const contarPuestosPropietario = async (req, res) => {
  const { ci } = req.params;
  if (!ci) {
    return res.status(400).json({ error: 'Debe proporcionar el CI del propietario.' });
  }
  try {
    const [rows] = await pool.query('SELECT cantidadPuestosPropietario(?) AS cantidad', [ci]);
    const cantidad = rows?.[0]?.cantidad ?? 0;
    res.json({ cantidad });
  } catch (error) {
    res
      .status(500)
      .json({ error: 'Error al obtener la cantidad de puestos del propietario.', details: error.message });
  }
};

const promedioVentasDiarias = async (req, res) => {
  const { puesto } = req.params;
  if (!puesto) {
    return res.status(400).json({ error: 'Debe proporcionar el número de puesto.' });
  }
  try {
    const [rows] = await pool.query('SELECT promedioVentasDiarias(?) AS promedio', [puesto]);
    const promedio = rows?.[0]?.promedio ?? 0;
    res.json({ promedio });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el promedio de ventas.', details: error.message });
  }
};

const listarProductosPorFecha = async (req, res) => {
  const { fecha } = req.query;
  if (!fecha) {
    return res.status(400).json({ error: 'Debe proporcionar la fecha a consultar.' });
  }
  try {
    const [rows] = await pool.query('CALL listarProductosPorFecha(?)', [fecha]);
    const data = normalizeProcedureResult(rows);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar los productos por fecha.', details: error.message });
  }
};

const contarPedidosCliente = async (req, res) => {
  const { ci, inicio, fin } = req.query;
  if (!ci || !inicio || !fin) {
    return res.status(400).json({ error: 'Debe proporcionar el CI y el rango de fechas.' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.query('CALL contarPedidosCliente(?, ?, ?, @total)', [ci, inicio, fin]);
    const [[row]] = await connection.query('SELECT @total AS total');
    res.json({ total: row?.total ?? 0 });
  } catch (error) {
    res.status(500).json({ error: 'Error al contar los pedidos del cliente.', details: error.message });
  } finally {
    connection.release();
  }
};

const ingresosTotalesPuesto = async (req, res) => {
  const { puesto } = req.params;
  if (!puesto) {
    return res.status(400).json({ error: 'Debe proporcionar el número de puesto.' });
  }
  const connection = await pool.getConnection();
  try {
    await connection.query('CALL ingresosTotalesPuesto(?, @total)', [puesto]);
    const [[row]] = await connection.query('SELECT @total AS total');
    res.json({ total: row?.total ?? 0 });
  } catch (error) {
    res.status(500).json({ error: 'Error al calcular los ingresos del puesto.', details: error.message });
  } finally {
    connection.release();
  }
};

const clasificarPuestosPorIngresos = async (req, res) => {
  try {
    const [rows] = await pool.query('CALL clasificarPuestosPorIngresos()');
    const data = normalizeProcedureResult(rows);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al clasificar los puestos.', details: error.message });
  }
};

const listarPropietariosYPuestos = async (req, res) => {
  try {
    const [rows] = await pool.query('CALL listarPropietariosYPuestos()');
    const data = normalizeProcedureResult(rows);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar propietarios y puestos.', details: error.message });
  }
};

const generarReporteClientes = async (req, res) => {
  try {
    const [rows] = await pool.query('CALL generarReporteClientes()');
    const data = normalizeProcedureResult(rows);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al generar el reporte de clientes.', details: error.message });
  }
};

const crearPedidoConAuditoria = async (req, res) => {
  const { ci_cliente, nropuesto, fecha, detalles = [] } = req.body;
  if (!ci_cliente || !nropuesto || !fecha) {
    return res.status(400).json({ error: 'Debe proporcionar ci_cliente, nropuesto y fecha.' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [[next]] = await connection.query(
      'SELECT COALESCE(MAX(cod_pedido), 0) + 1 AS siguiente FROM pedido'
    );
    const codPedido = req.body.cod_pedido ?? next.siguiente;

    await connection.query(
      'INSERT INTO pedido (cod_pedido, ci_cliente, nropuesto, fecha) VALUES (?, ?, ?, ?)',
      [codPedido, ci_cliente, nropuesto, fecha]
    );

    if (Array.isArray(detalles)) {
      for (const detalle of detalles) {
        if (detalle?.cod_producto && detalle?.cantidad) {
          await connection.query(
            'INSERT INTO contiene (cod_pedido, cod_producto, cantidad) VALUES (?, ?, ?)',
            [codPedido, detalle.cod_producto, detalle.cantidad]
          );
        }
      }
    }

    await connection.commit();

    const [logRows] = await connection.query(
      'SELECT * FROM log_pedidos WHERE cod_pedido = ? ORDER BY id DESC LIMIT 5',
      [codPedido]
    );

    res.status(201).json({
      cod_pedido: codPedido,
      log: logRows,
      message: 'Pedido creado y trigger de auditoría ejecutado.',
    });
  } catch (error) {
    await connection.rollback();
    if (error?.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe un pedido con ese código.' });
    }
    res.status(500).json({ error: 'Error al crear el pedido.', details: error.message });
  } finally {
    connection.release();
  }
};

const registrarProductoConValidacion = async (req, res) => {
  const {
    nombre = 'Producto de prueba',
    precio_venta,
    descripcion = 'Producto generado desde el panel',
    marca = 'Generico',
    categoria = 'General',
    unid_medida = 'u',
    fecha_venc = new Date().toISOString().slice(0, 10),
  } = req.body;

  if (precio_venta === undefined) {
    return res.status(400).json({ error: 'Debe proporcionar el precio_venta.' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [[next]] = await connection.query(
      'SELECT COALESCE(MAX(cod_producto), 0) + 1 AS siguiente FROM producto'
    );
    const codProducto = req.body.cod_producto ?? next.siguiente;

    await connection.query(
      `INSERT INTO producto (cod_producto, nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [codProducto, nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc]
    );

    await connection.commit();

    res.status(201).json({
      cod_producto: codProducto,
      message: 'Producto creado correctamente (trigger de validación satisfecho).',
    });
  } catch (error) {
    await connection.rollback();
    if (error?.errno === 1644 || error?.code === 'ER_SIGNAL_EXCEPTION') {
      return res
        .status(400)
        .json({ error: 'El trigger impidió crear el producto.', details: error.message });
    }
    if (error?.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe un producto con ese código.' });
    }
    res.status(500).json({ error: 'Error al crear el producto.', details: error.message });
  } finally {
    connection.release();
  }
};

const registrarVentaActualizarStock = async (req, res) => {
  const { cod_pedido, cod_producto, cantidad } = req.body;
  if (!cod_pedido || !cod_producto || !cantidad) {
    return res
      .status(400)
      .json({ error: 'Debe proporcionar cod_pedido, cod_producto y cantidad.' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    await connection.query(
      'INSERT INTO contiene (cod_pedido, cod_producto, cantidad) VALUES (?, ?, ?)',
      [cod_pedido, cod_producto, cantidad]
    );

    await connection.commit();

    const [[stockRow]] = await pool.query(
      `SELECT e.stock
         FROM expende e
         JOIN pedido pe ON pe.nropuesto = e.nropuesto
        WHERE pe.cod_pedido = ? AND e.cod_producto = ?`,
      [cod_pedido, cod_producto]
    );

    res.status(201).json({
      message: 'Venta registrada. Trigger de actualización de stock ejecutado.',
      stockActual: stockRow?.stock ?? null,
    });
  } catch (error) {
    await connection.rollback();
    if (error?.code === 'ER_DUP_ENTRY') {
      return res
        .status(409)
        .json({ error: 'Ya existe un registro de venta para ese pedido y producto.' });
    }
    res.status(500).json({ error: 'Error al registrar la venta (contiene).', details: error.message });
  } finally {
    connection.release();
  }
};

module.exports = {
  calcularEdadCliente,
  contarPuestosPropietario,
  promedioVentasDiarias,
  listarProductosPorFecha,
  contarPedidosCliente,
  ingresosTotalesPuesto,
  clasificarPuestosPorIngresos,
  listarPropietariosYPuestos,
  generarReporteClientes,
  crearPedidoConAuditoria,
  registrarProductoConValidacion,
  registrarVentaActualizarStock,
};
