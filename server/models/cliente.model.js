const pool = require('../config/db');

const obtenerClientes = async () => {
  const [rows] = await pool.query(
    `SELECT c.*, p.paterno, p.materno, p.nombre, p.fecha_nac, p.sexo, p.telefono, p.direccion
     FROM cliente c
     INNER JOIN persona p ON p.ci = c.ci_cliente`
  );
  return rows;
};

const obtenerClientePorCi = async (ci_cliente) => {
  const [rows] = await pool.query(
    `SELECT c.*, p.paterno, p.materno, p.nombre, p.fecha_nac, p.sexo, p.telefono, p.direccion
     FROM cliente c
     INNER JOIN persona p ON p.ci = c.ci_cliente
     WHERE c.ci_cliente = ?`,
    [ci_cliente]
  );
  return rows[0] || null;
};

const crearCliente = async (cliente) => {
  const { ci_cliente, categoria, fecha_registro } = cliente;
  await pool.execute(
    'INSERT INTO cliente (ci_cliente, categoria, fecha_registro) VALUES (?, ?, ?)',
    [ci_cliente, categoria, fecha_registro]
  );
  return obtenerClientePorCi(ci_cliente);
};

const actualizarCliente = async (ci_cliente, cliente) => {
  const { categoria, fecha_registro } = cliente;
  const [result] = await pool.execute(
    'UPDATE cliente SET categoria = ?, fecha_registro = ? WHERE ci_cliente = ?',
    [categoria, fecha_registro, ci_cliente]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerClientePorCi(ci_cliente);
};

const eliminarCliente = async (ci_cliente) => {
  const [result] = await pool.execute('DELETE FROM cliente WHERE ci_cliente = ?', [ci_cliente]);
  return result.affectedRows > 0;
};

const obtenerPedidosPorCliente = async (ci_cliente) => {
  const [rows] = await pool.query(
    `SELECT pe.*
     FROM pedido pe
     WHERE pe.ci_cliente = ?`,
    [ci_cliente]
  );
  return rows;
};

module.exports = {
  obtenerClientes,
  obtenerClientePorCi,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
  obtenerPedidosPorCliente,
};
