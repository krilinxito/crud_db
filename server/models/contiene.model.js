const pool = require('../config/db');

const obtenerContiene = async () => {
  const [rows] = await pool.query('SELECT * FROM contiene');
  return rows;
};

const obtenerContienePorIds = async (cod_producto, cod_pedido) => {
  const [rows] = await pool.query(
    'SELECT * FROM contiene WHERE cod_producto = ? AND cod_pedido = ?',
    [cod_producto, cod_pedido]
  );
  return rows[0] || null;
};

const crearContiene = async (registro) => {
  const { cod_producto, cod_pedido, cantidad } = registro;
  await pool.execute(
    'INSERT INTO contiene (cod_producto, cod_pedido, cantidad) VALUES (?, ?, ?)',
    [cod_producto, cod_pedido, cantidad]
  );
  return obtenerContienePorIds(cod_producto, cod_pedido);
};

const actualizarContiene = async (cod_producto, cod_pedido, registro) => {
  const { cantidad } = registro;
  const [result] = await pool.execute(
    'UPDATE contiene SET cantidad = ? WHERE cod_producto = ? AND cod_pedido = ?',
    [cantidad, cod_producto, cod_pedido]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerContienePorIds(cod_producto, cod_pedido);
};

const eliminarContiene = async (cod_producto, cod_pedido) => {
  const [result] = await pool.execute(
    'DELETE FROM contiene WHERE cod_producto = ? AND cod_pedido = ?',
    [cod_producto, cod_pedido]
  );
  return result.affectedRows > 0;
};

module.exports = {
  obtenerContiene,
  obtenerContienePorIds,
  crearContiene,
  actualizarContiene,
  eliminarContiene,
};
