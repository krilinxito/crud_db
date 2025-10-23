const express = require('express');
const {
  calcularEdadCliente,
  contarPuestosPropietario,
  promedioVentasDiarias,
  listarProductosPorFecha,
  contarPedidosCliente,
  ingresosTotalesPuesto,
  clasificarPuestosPorIngresos,
  listarPropietariosYPuestos,
  generarReporteClientes,
  crearPedidoConAuditoria,
  registrarProductoConValidacion,
  registrarVentaActualizarStock,
} = require('../controllers/operaciones.controller');

const router = express.Router();

router.get('/funciones/edad-cliente/:ci', calcularEdadCliente);
router.get('/funciones/cantidad-puestos/:ci', contarPuestosPropietario);
router.get('/funciones/promedio-ventas/:puesto', promedioVentasDiarias);

router.get('/procedimientos/productos-por-fecha', listarProductosPorFecha);
router.get('/procedimientos/pedidos-cliente', contarPedidosCliente);
router.get('/procedimientos/ingresos-puesto/:puesto', ingresosTotalesPuesto);

router.get('/cursores/clasificacion-puestos', clasificarPuestosPorIngresos);
router.get('/cursores/propietarios-puestos', listarPropietariosYPuestos);
router.get('/cursores/reporte-clientes', generarReporteClientes);

router.post('/triggers/pedido', crearPedidoConAuditoria);
router.post('/triggers/producto', registrarProductoConValidacion);
router.post('/triggers/venta', registrarVentaActualizarStock);

module.exports = router;
