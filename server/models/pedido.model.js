const pool = require('../config/db');

const obtenerPedidos = async () => {
  const [rows] = await pool.query('SELECT * FROM pedido');
  return rows;
};

const obtenerPedidoPorCodigo = async (cod_pedido) => {
  const [rows] = await pool.query('SELECT * FROM pedido WHERE cod_pedido = ?', [cod_pedido]);
  return rows[0] || null;
};

const crearPedido = async (pedido) => {
  const { cod_pedido, fecha, ci_cliente, nropuesto } = pedido;
  await pool.execute(
    'INSERT INTO pedido (cod_pedido, fecha, ci_cliente, nropuesto) VALUES (?, ?, ?, ?)',
    [cod_pedido, fecha, ci_cliente, nropuesto]
  );
  return obtenerPedidoPorCodigo(cod_pedido);
};

const actualizarPedido = async (cod_pedido, pedido) => {
  const { fecha, ci_cliente, nropuesto } = pedido;
  const [result] = await pool.execute(
    'UPDATE pedido SET fecha = ?, ci_cliente = ?, nropuesto = ? WHERE cod_pedido = ?',
    [fecha, ci_cliente, nropuesto, cod_pedido]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerPedidoPorCodigo(cod_pedido);
};

const eliminarPedido = async (cod_pedido) => {
  const [result] = await pool.execute('DELETE FROM pedido WHERE cod_pedido = ?', [cod_pedido]);
  return result.affectedRows > 0;
};

const obtenerProductosPorPedido = async (cod_pedido) => {
  const [rows] = await pool.query(
    `SELECT pro.*, co.cantidad
     FROM contiene co
     INNER JOIN producto pro ON pro.cod_producto = co.cod_producto
     WHERE co.cod_pedido = ?`,
    [cod_pedido]
  );
  return rows;
};

module.exports = {
  obtenerPedidos,
  obtenerPedidoPorCodigo,
  crearPedido,
  actualizarPedido,
  eliminarPedido,
  obtenerProductosPorPedido,
};
