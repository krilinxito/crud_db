const pool = require('../config/db');

const mapearPropietariosQuery = `
  SELECT pr.*, pe.paterno, pe.materno, pe.nombre, pe.fecha_nac, pe.sexo, pe.telefono, pe.direccion
  FROM propietario pr
  INNER JOIN persona pe ON pe.ci = pr.ci_propietario
`;

const obtenerPropietarios = async () => {
  const [rows] = await pool.query(mapearPropietariosQuery);
  return rows;
};

const obtenerPropietarioPorCi = async (ci_propietario) => {
  const [rows] = await pool.query(`${mapearPropietariosQuery} WHERE pr.ci_propietario = ?`, [ci_propietario]);
  return rows[0] || null;
};

const crearPropietario = async (propietario) => {
  const { ci_propietario, nroLicencia } = propietario;
  await pool.execute(
    'INSERT INTO propietario (ci_propietario, nroLicencia) VALUES (?, ?)',
    [ci_propietario, nroLicencia]
  );
  return obtenerPropietarioPorCi(ci_propietario);
};

const actualizarPropietario = async (ci_propietario, propietario) => {
  const { nroLicencia } = propietario;
  const [result] = await pool.execute(
    'UPDATE propietario SET nroLicencia = ? WHERE ci_propietario = ?',
    [nroLicencia, ci_propietario]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerPropietarioPorCi(ci_propietario);
};

const eliminarPropietario = async (ci_propietario) => {
  const [result] = await pool.execute('DELETE FROM propietario WHERE ci_propietario = ?', [ci_propietario]);
  return result.affectedRows > 0;
};

const obtenerPuestosPorPropietario = async (ci_propietario) => {
  const [rows] = await pool.query(
    `SELECT pu.*
     FROM puesto pu
     WHERE pu.ci_propietario = ?`,
    [ci_propietario]
  );
  return rows;
};

const obtenerEmpleadosPorPropietario = async (ci_propietario) => {
  const [rows] = await pool.query(
    `SELECT em.*, per.paterno, per.materno, per.nombre, per.fecha_nac, per.sexo, per.telefono, per.direccion, emp.fecha_contratacion
     FROM emplea emp
     INNER JOIN empleado em ON em.ci_empleado = emp.ci_empleado
     INNER JOIN persona per ON per.ci = em.ci_empleado
     WHERE emp.ci_propietario = ?`,
    [ci_propietario]
  );
  return rows;
};

module.exports = {
  obtenerPropietarios,
  obtenerPropietarioPorCi,
  crearPropietario,
  actualizarPropietario,
  eliminarPropietario,
  obtenerPuestosPorPropietario,
  obtenerEmpleadosPorPropietario,
};
