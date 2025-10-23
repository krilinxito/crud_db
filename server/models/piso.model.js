const pool = require('../config/db');

const obtenerPisos = async () => {
  const [rows] = await pool.query('SELECT nro_piso, Area AS area, servicio FROM piso');
  return rows;
};

const obtenerPisoPorNumero = async (nro_piso) => {
  const [rows] = await pool.query(
    'SELECT nro_piso, Area AS area, servicio FROM piso WHERE nro_piso = ?',
    [nro_piso]
  );
  return rows[0] || null;
};

const crearPiso = async (piso) => {
  const { nro_piso, area, servicio } = piso;
  await pool.execute(
    'INSERT INTO piso (nro_piso, area, servicio) VALUES (?, ?, ?)',
    [nro_piso, area, servicio]
  );
  return obtenerPisoPorNumero(nro_piso);
};

const actualizarPiso = async (nro_piso, piso) => {
  const { area, servicio } = piso;
  const [result] = await pool.execute(
    'UPDATE piso SET area = ?, servicio = ? WHERE nro_piso = ?',
    [area, servicio, nro_piso]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerPisoPorNumero(nro_piso);
};

const eliminarPiso = async (nro_piso) => {
  const [result] = await pool.execute('DELETE FROM piso WHERE nro_piso = ?', [nro_piso]);
  return result.affectedRows > 0;
};

const obtenerSectoresPorPiso = async (nro_piso) => {
  const [rows] = await pool.query(
    'SELECT se.* FROM sector se WHERE se.nro_piso = ?',
    [nro_piso]
  );
  return rows;
};

module.exports = {
  obtenerPisos,
  obtenerPisoPorNumero,
  crearPiso,
  actualizarPiso,
  eliminarPiso,
  obtenerSectoresPorPiso,
};
