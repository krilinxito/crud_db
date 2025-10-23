const pool = require('../config/db');

const obtenerExpende = async () => {
  const [rows] = await pool.query('SELECT * FROM expende');
  return rows;
};

const obtenerExpendePorIds = async (nropuesto, cod_producto) => {
  const [rows] = await pool.query(
    'SELECT * FROM expende WHERE nropuesto = ? AND cod_producto = ?',
    [nropuesto, cod_producto]
  );
  return rows[0] || null;
};

const crearExpende = async (registro) => {
  const { nropuesto, cod_producto, stock } = registro;
  await pool.execute(
    'INSERT INTO expende (nropuesto, cod_producto, stock) VALUES (?, ?, ?)',
    [nropuesto, cod_producto, stock]
  );
  return obtenerExpendePorIds(nropuesto, cod_producto);
};

const actualizarExpende = async (nropuesto, cod_producto, registro) => {
  const { stock } = registro;
  const [result] = await pool.execute(
    'UPDATE expende SET stock = ? WHERE nropuesto = ? AND cod_producto = ?',
    [stock, nropuesto, cod_producto]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerExpendePorIds(nropuesto, cod_producto);
};

const eliminarExpende = async (nropuesto, cod_producto) => {
  const [result] = await pool.execute(
    'DELETE FROM expende WHERE nropuesto = ? AND cod_producto = ?',
    [nropuesto, cod_producto]
  );
  return result.affectedRows > 0;
};

module.exports = {
  obtenerExpende,
  obtenerExpendePorIds,
  crearExpende,
  actualizarExpende,
  eliminarExpende,
};
