const pool = require('../config/db');

const obtenerProvee = async () => {
  const [rows] = await pool.query('SELECT * FROM provee');
  return rows;
};

const obtenerProveePorIds = async (cod_producto, ci_proveedor) => {
  const [rows] = await pool.query(
    'SELECT * FROM provee WHERE cod_producto = ? AND ci_proveedor = ?',
    [cod_producto, ci_proveedor]
  );
  return rows[0] || null;
};

const crearProvee = async (registro) => {
  const { cod_producto, ci_proveedor, precio_adquisicion, cantidad, fecha_entrega } = registro;
  await pool.execute(
    'INSERT INTO provee (cod_producto, ci_proveedor, precio_adquisicion, cantidad, fecha_entrega) VALUES (?, ?, ?, ?, ?)',
    [cod_producto, ci_proveedor, precio_adquisicion, cantidad, fecha_entrega]
  );
  return obtenerProveePorIds(cod_producto, ci_proveedor);
};

const actualizarProvee = async (cod_producto, ci_proveedor, registro) => {
  const { precio_adquisicion, cantidad, fecha_entrega } = registro;
  const [result] = await pool.execute(
    'UPDATE provee SET precio_adquisicion = ?, cantidad = ?, fecha_entrega = ? WHERE cod_producto = ? AND ci_proveedor = ?',
    [precio_adquisicion, cantidad, fecha_entrega, cod_producto, ci_proveedor]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerProveePorIds(cod_producto, ci_proveedor);
};

const eliminarProvee = async (cod_producto, ci_proveedor) => {
  const [result] = await pool.execute(
    'DELETE FROM provee WHERE cod_producto = ? AND ci_proveedor = ?',
    [cod_producto, ci_proveedor]
  );
  return result.affectedRows > 0;
};

module.exports = {
  obtenerProvee,
  obtenerProveePorIds,
  crearProvee,
  actualizarProvee,
  eliminarProvee,
};
