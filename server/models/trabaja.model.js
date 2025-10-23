const pool = require('../config/db');

const obtenerTrabaja = async () => {
  const [rows] = await pool.query('SELECT * FROM trabaja');
  return rows;
};

const obtenerTrabajaPorIds = async (nropuesto, ci_empleado) => {
  const [rows] = await pool.query(
    'SELECT * FROM trabaja WHERE nropuesto = ? AND ci_empleado = ?',
    [nropuesto, ci_empleado]
  );
  return rows[0] || null;
};

const crearTrabaja = async (registro) => {
  const { nropuesto, ci_empleado, fecha, salario, rol, horario } = registro;
  await pool.execute(
    'INSERT INTO trabaja (nropuesto, ci_empleado, fecha, salario, rol, horario) VALUES (?, ?, ?, ?, ?, ?)',
    [nropuesto, ci_empleado, fecha, salario, rol, horario]
  );
  return obtenerTrabajaPorIds(nropuesto, ci_empleado);
};

const actualizarTrabaja = async (nropuesto, ci_empleado, registro) => {
  const { fecha, salario, rol, horario } = registro;
  const [result] = await pool.execute(
    'UPDATE trabaja SET fecha = ?, salario = ?, rol = ?, horario = ? WHERE nropuesto = ? AND ci_empleado = ?',
    [fecha, salario, rol, horario, nropuesto, ci_empleado]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerTrabajaPorIds(nropuesto, ci_empleado);
};

const eliminarTrabaja = async (nropuesto, ci_empleado) => {
  const [result] = await pool.execute(
    'DELETE FROM trabaja WHERE nropuesto = ? AND ci_empleado = ?',
    [nropuesto, ci_empleado]
  );
  return result.affectedRows > 0;
};

module.exports = {
  obtenerTrabaja,
  obtenerTrabajaPorIds,
  crearTrabaja,
  actualizarTrabaja,
  eliminarTrabaja,
};
