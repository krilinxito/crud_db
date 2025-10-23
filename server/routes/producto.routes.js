const express = require('express');
const router = express.Router();
const {
  obtenerProductos,
  crearProductoController,
  obtenerProducto,
  actualizarProductoController,
  eliminarProductoController,
  obtenerPuestosDeProducto,
  obtenerPedidosDeProducto,
  obtenerProveedoresDeProducto,
} = require('../controllers/producto.controller');

router.get('/', obtenerProductos);
router.post('/', crearProductoController);
router.get('/:cod_producto/puestos', obtenerPuestosDeProducto);
router.get('/:cod_producto/pedidos', obtenerPedidosDeProducto);
router.get('/:cod_producto/proveedores', obtenerProveedoresDeProducto);
router.get('/:cod_producto', obtenerProducto);
router.put('/:cod_producto', actualizarProductoController);
router.delete('/:cod_producto', eliminarProductoController);

module.exports = router;
    
