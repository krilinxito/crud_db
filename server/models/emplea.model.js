const pool = require('../config/db');

const obtenerEmplea = async () => {
  const [rows] = await pool.query('SELECT * FROM emplea');
  return rows;
};

const obtenerEmpleaPorIds = async (ci_propietario, ci_empleado) => {
  const [rows] = await pool.query(
    'SELECT * FROM emplea WHERE ci_propietario = ? AND ci_empleado = ?',
    [ci_propietario, ci_empleado]
  );
  return rows[0] || null;
};

const crearEmplea = async (registro) => {
  const { ci_propietario, ci_empleado, fecha_contratacion } = registro;
  await pool.execute(
    'INSERT INTO emplea (ci_propietario, ci_empleado, fecha_contratacion) VALUES (?, ?, ?)',
    [ci_propietario, ci_empleado, fecha_contratacion]
  );
  return obtenerEmpleaPorIds(ci_propietario, ci_empleado);
};

const actualizarEmplea = async (ci_propietario, ci_empleado, registro) => {
  const { fecha_contratacion } = registro;
  const [result] = await pool.execute(
    'UPDATE emplea SET fecha_contratacion = ? WHERE ci_propietario = ? AND ci_empleado = ?',
    [fecha_contratacion, ci_propietario, ci_empleado]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerEmpleaPorIds(ci_propietario, ci_empleado);
};

const eliminarEmplea = async (ci_propietario, ci_empleado) => {
  const [result] = await pool.execute(
    'DELETE FROM emplea WHERE ci_propietario = ? AND ci_empleado = ?',
    [ci_propietario, ci_empleado]
  );
  return result.affectedRows > 0;
};

module.exports = {
  obtenerEmplea,
  obtenerEmpleaPorIds,
  crearEmplea,
  actualizarEmplea,
  eliminarEmplea,
};
