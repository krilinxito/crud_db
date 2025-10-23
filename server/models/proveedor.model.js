const pool = require('../config/db');

const baseQuery = `
  SELECT pr.*, pe.paterno, pe.materno, pe.nombre, pe.fecha_nac, pe.sexo, pe.telefono, pe.direccion
  FROM proveedor pr
  INNER JOIN persona pe ON pe.ci = pr.ci_proveedor
`;

const obtenerProveedores = async () => {
  const [rows] = await pool.query(baseQuery);
  return rows;
};

const obtenerProveedorPorCi = async (ci_proveedor) => {
  const [rows] = await pool.query(`${baseQuery} WHERE pr.ci_proveedor = ?`, [ci_proveedor]);
  return rows[0] || null;
};

const crearProveedor = async (proveedor) => {
  const { ci_proveedor, razon_social, tipo } = proveedor;
  await pool.execute(
    'INSERT INTO proveedor (ci_proveedor, razon_social, tipo) VALUES (?, ?, ?)',
    [ci_proveedor, razon_social, tipo]
  );
  return obtenerProveedorPorCi(ci_proveedor);
};

const actualizarProveedor = async (ci_proveedor, proveedor) => {
  const { razon_social, tipo } = proveedor;
  const [result] = await pool.execute(
    'UPDATE proveedor SET razon_social = ?, tipo = ? WHERE ci_proveedor = ?',
    [razon_social, tipo, ci_proveedor]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerProveedorPorCi(ci_proveedor);
};

const eliminarProveedor = async (ci_proveedor) => {
  const [result] = await pool.execute('DELETE FROM proveedor WHERE ci_proveedor = ?', [ci_proveedor]);
  return result.affectedRows > 0;
};

const obtenerProductosPorProveedor = async (ci_proveedor) => {
  const [rows] = await pool.query(
    `SELECT pro.*, pv.precio_adquisicion, pv.cantidad, pv.fecha_entrega
     FROM provee pv
     INNER JOIN producto pro ON pro.cod_producto = pv.cod_producto
     WHERE pv.ci_proveedor = ?`,
    [ci_proveedor]
  );
  return rows;
};

module.exports = {
  obtenerProveedores,
  obtenerProveedorPorCi,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor,
  obtenerProductosPorProveedor,
};
