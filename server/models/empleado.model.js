const pool = require('../config/db');

const baseQuery = `
  SELECT em.*, pe.paterno, pe.materno, pe.nombre, pe.fecha_nac, pe.sexo, pe.telefono, pe.direccion
  FROM empleado em
  INNER JOIN persona pe ON pe.ci = em.ci_empleado
`;

const obtenerEmpleados = async () => {
  const [rows] = await pool.query(baseQuery);
  return rows;
};

const obtenerEmpleadoPorCi = async (ci_empleado) => {
  const [rows] = await pool.query(`${baseQuery} WHERE em.ci_empleado = ?`, [ci_empleado]);
  return rows[0] || null;
};

const crearEmpleado = async (empleado) => {
  const { ci_empleado, estado } = empleado;
  await pool.execute(
    'INSERT INTO empleado (ci_empleado, estado) VALUES (?, ?)',
    [ci_empleado, estado]
  );
  return obtenerEmpleadoPorCi(ci_empleado);
};

const actualizarEmpleado = async (ci_empleado, empleado) => {
  const { estado } = empleado;
  const [result] = await pool.execute(
    'UPDATE empleado SET estado = ? WHERE ci_empleado = ?',
    [estado, ci_empleado]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerEmpleadoPorCi(ci_empleado);
};

const eliminarEmpleado = async (ci_empleado) => {
  const [result] = await pool.execute('DELETE FROM empleado WHERE ci_empleado = ?', [ci_empleado]);
  return result.affectedRows > 0;
};

const obtenerPuestosPorEmpleado = async (ci_empleado) => {
  const [rows] = await pool.query(
    `SELECT pu.*, tr.fecha, tr.salario, tr.rol, tr.horario
     FROM trabaja tr
     INNER JOIN puesto pu ON pu.nropuesto = tr.nropuesto
     WHERE tr.ci_empleado = ?`,
    [ci_empleado]
  );
  return rows;
};

const obtenerPropietariosPorEmpleado = async (ci_empleado) => {
  const [rows] = await pool.query(
    `SELECT pr.*, pe.paterno, pe.materno, pe.nombre, pe.fecha_nac, pe.sexo, pe.telefono, pe.direccion, em.fecha_contratacion
     FROM emplea em
     INNER JOIN propietario pr ON pr.ci_propietario = em.ci_propietario
     INNER JOIN persona pe ON pe.ci = pr.ci_propietario
     WHERE em.ci_empleado = ?`,
    [ci_empleado]
  );
  return rows;
};

module.exports = {
  obtenerEmpleados,
  obtenerEmpleadoPorCi,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  obtenerPuestosPorEmpleado,
  obtenerPropietariosPorEmpleado,
};
