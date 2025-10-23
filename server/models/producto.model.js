const pool = require('../config/db');

const obtenerTodosLosProductos = async () => {
  const [rows] = await pool.query('SELECT * FROM producto');
  return rows;
};

const obtenerProductoPorCodigo = async (cod_producto) => {
  const [rows] = await pool.query('SELECT * FROM producto WHERE cod_producto = ?', [cod_producto]);
  return rows[0] || null;
};

const crearProducto = async (producto) => {
  const { cod_producto, nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc } = producto;
  await pool.execute(
    'INSERT INTO producto (cod_producto, nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [cod_producto, nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc]
  );
  return obtenerProductoPorCodigo(cod_producto);
};

const actualizarProducto = async (cod_producto, producto) => {
  const { nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc } = producto;
  const [result] = await pool.execute(
    'UPDATE producto SET nombre = ?, precio_venta = ?, descripcion = ?, marca = ?, categoria = ?, unid_medida = ?, fecha_venc = ? WHERE cod_producto = ?',
    [nombre, precio_venta, descripcion, marca, categoria, unid_medida, fecha_venc, cod_producto]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerProductoPorCodigo(cod_producto);
};

const eliminarProducto = async (cod_producto) => {
  const [result] = await pool.execute('DELETE FROM producto WHERE cod_producto = ?', [cod_producto]);
  return result.affectedRows > 0;
};

const obtenerPuestosQueExpendenProducto = async (cod_producto) => {
  const [rows] = await pool.query(
    `SELECT pu.*, ex.stock
     FROM expende ex
     INNER JOIN puesto pu ON pu.nropuesto = ex.nropuesto
     WHERE ex.cod_producto = ?`,
    [cod_producto]
  );
  return rows;
};

const obtenerPedidosConProducto = async (cod_producto) => {
  const [rows] = await pool.query(
    `SELECT pe.*, co.cantidad
     FROM contiene co
     INNER JOIN pedido pe ON pe.cod_pedido = co.cod_pedido
     WHERE co.cod_producto = ?`,
    [cod_producto]
  );
  return rows;
};

const obtenerProveedoresDelProducto = async (cod_producto) => {
  const [rows] = await pool.query(
    `SELECT pr.*, pv.precio_adquisicion, pv.cantidad, pv.fecha_entrega
     FROM provee pv
     INNER JOIN proveedor pr ON pr.ci_proveedor = pv.ci_proveedor
     WHERE pv.cod_producto = ?`,
    [cod_producto]
  );
  return rows;
};

module.exports = {
  obtenerTodosLosProductos,
  obtenerProductoPorCodigo,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerPuestosQueExpendenProducto,
  obtenerPedidosConProducto,
  obtenerProveedoresDelProducto,
};
