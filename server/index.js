require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const pool = require('./config/db');

const apiRoutes = require('./routes/api.routes');
const personaRoutes = require('./routes/persona.routes');
const clienteRoutes = require('./routes/cliente.routes');
const propietarioRoutes = require('./routes/propietario.routes');
const proveedorRoutes = require('./routes/proveedor.routes');
const empleadoRoutes = require('./routes/empleado.routes');
const pisoRoutes = require('./routes/piso.routes');
const sectorRoutes = require('./routes/sector.routes');
const puestoRoutes = require('./routes/puesto.routes');
const productoRoutes = require('./routes/producto.routes');
const pedidoRoutes = require('./routes/pedido.routes');
const expendeRoutes = require('./routes/expende.routes');
const proveeRoutes = require('./routes/provee.routes');
const contieneRoutes = require('./routes/contiene.routes');
const trabajaRoutes = require('./routes/trabaja.routes');
const empleaRoutes = require('./routes/emplea.routes');
const operacionesRoutes = require('./routes/operaciones.routes');

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);
app.use(express.json());
app.use('/api', apiRoutes);
app.use('/api/personas', personaRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/propietarios', propietarioRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/empleados', empleadoRoutes);
app.use('/api/pisos', pisoRoutes);
app.use('/api/sectores', sectorRoutes);
app.use('/api/puestos', puestoRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/expende', expendeRoutes);
app.use('/api/provee', proveeRoutes);
app.use('/api/contiene', contieneRoutes);
app.use('/api/trabaja', trabajaRoutes);
app.use('/api/emplea', empleaRoutes);
app.use('/api/operaciones', operacionesRoutes);

async function testDbConnection() {
  try {
    await pool.query('SELECT 1');
    console.log('Conexion a la base de datos exitosa');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error.message);
  }
}

const PORT = process.env.PORT;
app.listen(PORT, () => {
  testDbConnection();
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
