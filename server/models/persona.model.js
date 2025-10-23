const pool = require('../config/db');

const PERSONA_WITH_ROLES_QUERY = `
  SELECT
    p.ci,
    p.paterno,
    p.materno,
    p.nombre,
    p.fecha_nac,
    p.sexo,
    p.telefono,
    p.direccion,
    CASE WHEN c.ci_cliente IS NOT NULL THEN 1 ELSE 0 END AS es_cliente,
    c.categoria AS cliente_categoria,
    c.fecha_registro AS cliente_fecha_registro,
    CASE WHEN pr.ci_propietario IS NOT NULL THEN 1 ELSE 0 END AS es_propietario,
    pr.nroLicencia AS propietario_nroLicencia,
    CASE WHEN prov.ci_proveedor IS NOT NULL THEN 1 ELSE 0 END AS es_proveedor,
    prov.razon_social AS proveedor_razon_social,
    prov.tipo AS proveedor_tipo,
    CASE WHEN e.ci_empleado IS NOT NULL THEN 1 ELSE 0 END AS es_empleado,
    e.estado AS empleado_estado
  FROM persona p
  LEFT JOIN cliente c ON c.ci_cliente = p.ci
  LEFT JOIN propietario pr ON pr.ci_propietario = p.ci
  LEFT JOIN proveedor prov ON prov.ci_proveedor = p.ci
  LEFT JOIN empleado e ON e.ci_empleado = p.ci
`;

const normalizeNullable = (value) => {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  return value;
};

const applyCliente = async (connection, ci, cliente) => {
  if (cliente) {
    await connection.execute(
      `INSERT INTO cliente (ci_cliente, categoria, fecha_registro)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE
         categoria = VALUES(categoria),
         fecha_registro = VALUES(fecha_registro)`,
      [ci, normalizeNullable(cliente.categoria), normalizeNullable(cliente.fecha_registro)]
    );
  } else {
    await connection.execute('DELETE FROM cliente WHERE ci_cliente = ?', [ci]);
  }
};

const applyPropietario = async (connection, ci, propietario) => {
  if (propietario) {
    await connection.execute(
      `INSERT INTO propietario (ci_propietario, nroLicencia)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE
         nroLicencia = VALUES(nroLicencia)`,
      [ci, normalizeNullable(propietario.nroLicencia)]
    );
  } else {
    await connection.execute('DELETE FROM propietario WHERE ci_propietario = ?', [ci]);
  }
};

const applyProveedor = async (connection, ci, proveedor) => {
  if (proveedor) {
    await connection.execute(
      `INSERT INTO proveedor (ci_proveedor, razon_social, tipo)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE
         razon_social = VALUES(razon_social),
         tipo = VALUES(tipo)`,
      [ci, normalizeNullable(proveedor.razon_social), normalizeNullable(proveedor.tipo)]
    );
  } else {
    await connection.execute('DELETE FROM proveedor WHERE ci_proveedor = ?', [ci]);
  }
};

const applyEmpleado = async (connection, ci, empleado) => {
  if (empleado) {
    await connection.execute(
      `INSERT INTO empleado (ci_empleado, estado)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE
         estado = VALUES(estado)`,
      [ci, normalizeNullable(empleado.estado)]
    );
  } else {
    await connection.execute('DELETE FROM empleado WHERE ci_empleado = ?', [ci]);
  }
};

const applyRoles = async (connection, ci, { cliente, propietario, proveedor, empleado }) => {
  await applyCliente(connection, ci, cliente ?? null);
  await applyPropietario(connection, ci, propietario ?? null);
  await applyProveedor(connection, ci, proveedor ?? null);
  await applyEmpleado(connection, ci, empleado ?? null);
};

const obtenerTodasLasPersonas = async () => {
  const [rows] = await pool.query(`${PERSONA_WITH_ROLES_QUERY} ORDER BY p.ci`);
  return rows;
};

const obtenerPersonaPorCi = async (ci) => {
  const [rows] = await pool.query(`${PERSONA_WITH_ROLES_QUERY} WHERE p.ci = ?`, [ci]);
  return rows[0] || null;
};

const crearPersona = async (persona) => {
  const {
    cliente,
    propietario,
    proveedor,
    empleado,
    ci,
    paterno,
    materno,
    nombre,
    fecha_nac,
    sexo,
    telefono,
    direccion,
  } = persona;

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    await connection.execute(
      `INSERT INTO persona (ci, paterno, materno, nombre, fecha_nac, sexo, telefono, direccion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [ci, paterno, materno, nombre, fecha_nac, sexo, telefono, direccion]
    );

    await applyRoles(connection, ci, { cliente, propietario, proveedor, empleado });

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  return obtenerPersonaPorCi(ci);
};

const actualizarPersona = async (ci, persona) => {
  const {
    cliente,
    propietario,
    proveedor,
    empleado,
    paterno,
    materno,
    nombre,
    fecha_nac,
    sexo,
    telefono,
    direccion,
  } = persona;

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      `UPDATE persona
       SET paterno = ?, materno = ?, nombre = ?, fecha_nac = ?, sexo = ?, telefono = ?, direccion = ?
       WHERE ci = ?`,
      [paterno, materno, nombre, fecha_nac, sexo, telefono, direccion, ci]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return null;
    }

    await applyRoles(connection, ci, { cliente, propietario, proveedor, empleado });

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  return obtenerPersonaPorCi(ci);
};

const eliminarPersona = async (ci) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    await connection.execute('DELETE FROM cliente WHERE ci_cliente = ?', [ci]);
    await connection.execute('DELETE FROM propietario WHERE ci_propietario = ?', [ci]);
    await connection.execute('DELETE FROM proveedor WHERE ci_proveedor = ?', [ci]);
    await connection.execute('DELETE FROM empleado WHERE ci_empleado = ?', [ci]);

    const [result] = await connection.execute('DELETE FROM persona WHERE ci = ?', [ci]);

    await connection.commit();
    return result.affectedRows > 0;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  obtenerTodasLasPersonas,
  obtenerPersonaPorCi,
  crearPersona,
  actualizarPersona,
  eliminarPersona,
};
