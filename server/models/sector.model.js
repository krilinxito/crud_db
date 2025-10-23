const pool = require('../config/db');

const obtenerSectores = async () => {
  const [rows] = await pool.query('SELECT * FROM sector');
  return rows;
};

const obtenerSectorPorCodigo = async (cod_sector) => {
  const [rows] = await pool.query('SELECT * FROM sector WHERE cod_sector = ?', [cod_sector]);
  return rows[0] || null;
};

const crearSector = async (sector) => {
  const { cod_sector, nombre_s, tipo, descripcion, ubicacion, nro_piso } = sector;
  await pool.execute(
    'INSERT INTO sector (cod_sector, nombre_s, tipo, descripcion, ubicacion, nro_piso) VALUES (?, ?, ?, ?, ?, ?)',
    [cod_sector, nombre_s, tipo, descripcion, ubicacion, nro_piso]
  );
  return obtenerSectorPorCodigo(cod_sector);
};

const actualizarSector = async (cod_sector, sector) => {
  const { nombre_s, tipo, descripcion, ubicacion, nro_piso } = sector;
  const [result] = await pool.execute(
    'UPDATE sector SET nombre_s = ?, tipo = ?, descripcion = ?, ubicacion = ?, nro_piso = ? WHERE cod_sector = ?',
    [nombre_s, tipo, descripcion, ubicacion, nro_piso, cod_sector]
  );
  if (result.affectedRows === 0) {
    return null;
  }
  return obtenerSectorPorCodigo(cod_sector);
};

const eliminarSector = async (cod_sector) => {
  const [result] = await pool.execute('DELETE FROM sector WHERE cod_sector = ?', [cod_sector]);
  return result.affectedRows > 0;
};

const obtenerPuestosPorSector = async (cod_sector) => {
  const [rows] = await pool.query(
    'SELECT pu.* FROM puesto pu WHERE pu.cod_sector = ?',
    [cod_sector]
  );
  return rows;
};

module.exports = {
  obtenerSectores,
  obtenerSectorPorCodigo,
  crearSector,
  actualizarSector,
  eliminarSector,
  obtenerPuestosPorSector,
};
