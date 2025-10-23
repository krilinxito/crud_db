import api from './client.js';

export const getEdadCliente = (ci) =>
  api.get(`/operaciones/funciones/edad-cliente/${encodeURIComponent(ci)}`);

export const getCantidadPuestosPropietario = (ci) =>
  api.get(`/operaciones/funciones/cantidad-puestos/${encodeURIComponent(ci)}`);

export const getPromedioVentasPuesto = (nroPuesto) =>
  api.get(`/operaciones/funciones/promedio-ventas/${encodeURIComponent(nroPuesto)}`);

export const listarProductosPorFecha = (fecha) =>
  api.get('/operaciones/procedimientos/productos-por-fecha', { params: { fecha } });

export const contarPedidosCliente = ({ ci, inicio, fin }) =>
  api.get('/operaciones/procedimientos/pedidos-cliente', {
    params: { ci, inicio, fin },
  });

export const obtenerIngresosPuesto = (nroPuesto) =>
  api.get(`/operaciones/procedimientos/ingresos-puesto/${encodeURIComponent(nroPuesto)}`);

export const clasificarPuestosPorIngresos = () =>
  api.get('/operaciones/cursores/clasificacion-puestos');

export const listarPropietariosYPuestos = () =>
  api.get('/operaciones/cursores/propietarios-puestos');

export const generarReporteClientes = () =>
  api.get('/operaciones/cursores/reporte-clientes');

export const crearPedidoAuditoria = (payload) =>
  api.post('/operaciones/triggers/pedido', payload);

export const crearProductoConValidacion = (payload) =>
  api.post('/operaciones/triggers/producto', payload);

export const registrarVentaActualizarStock = (payload) =>
  api.post('/operaciones/triggers/venta', payload);

export default {
  getEdadCliente,
  getCantidadPuestosPropietario,
  getPromedioVentasPuesto,
  listarProductosPorFecha,
  contarPedidosCliente,
  obtenerIngresosPuesto,
  clasificarPuestosPorIngresos,
  listarPropietariosYPuestos,
  generarReporteClientes,
  crearPedidoAuditoria,
  crearProductoConValidacion,
  registrarVentaActualizarStock,
};
