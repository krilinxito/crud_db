const pool = require('../config/db');

const obtenerPuestos = async () => {
  const [rows] = await pool.query('SELECT * FROM puesto');
  return rows;
};

const obtenerPuestoPorNumero = async (nropuesto) => {
  const [rows] = await pool.query('SELECT * FROM puesto WHERE nropuesto = ?', [nropuesto]);
  return rows[0] || null;
};

const crearPuesto = async (puesto) => {
  const { nropuesto, nombre, area, fecha_registro, ci_propietario, cod_sector } = puesto;
  await pool.execute(
    'INSERT INTO puesto (nropuesto, nombre, area, fecha_registro, ci_propietario, cod_sector) VALUES (?, ?, ?, ?, ?, ?)',
    [nropuesto, nombre, area, fecha_registro, ci_propietario, cod_sector]
  );
  return obtenerPuestoPorNumero(nropuesto);
};

const actualizarPuesto = async (nropuesto, puesto) => {
  const { nombre, area, fecha_registro, ci_propietario, cod_sector } = puesto;
  const [result] = await pool.execute(
    'UPDATE puesto SET nombre = ?, area = ?, fecha_registro = ?, ci_propietario = ?, cod_sector = ? WHERE nropuesto = ?',
    [nombre, area, fecha_registro, ci_propietario, cod_sector, nropuesto]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerPuestoPorNumero(nropuesto);
};

const eliminarPuesto = async (nropuesto) => {
  const [result] = await pool.execute('DELETE FROM puesto WHERE nropuesto = ?', [nropuesto]);
  return result.affectedRows > 0;
};

const obtenerPedidosPorPuesto = async (nropuesto) => {
  const [rows] = await pool.query(
    'SELECT pe.* FROM pedido pe WHERE pe.nropuesto = ?',
    [nropuesto]
  );
  return rows;
};

const obtenerProductosPorPuesto = async (nropuesto) => {
  const [rows] = await pool.query(
    `SELECT pro.*, ex.stock
     FROM expende ex
     INNER JOIN producto pro ON pro.cod_producto = ex.cod_producto
     WHERE ex.nropuesto = ?`,
    [nropuesto]
  );
  return rows;
};

const obtenerEmpleadosPorPuesto = async (nropuesto) => {
  const [rows] = await pool.query(
    `SELECT em.*, per.paterno, per.materno, per.nombre, per.fecha_nac, per.sexo, per.telefono, per.direccion,
            tr.fecha, tr.salario, tr.rol, tr.horario
     FROM trabaja tr
     INNER JOIN empleado em ON em.ci_empleado = tr.ci_empleado
     INNER JOIN persona per ON per.ci = em.ci_empleado
     WHERE tr.nropuesto = ?`,
    [nropuesto]
  );
  return rows;
};

module.exports = {
  obtenerPuestos,
  obtenerPuestoPorNumero,
  crearPuesto,
  actualizarPuesto,
  eliminarPuesto,
  obtenerPedidosPorPuesto,
  obtenerProductosPorPuesto,
  obtenerEmpleadosPorPuesto,
};
