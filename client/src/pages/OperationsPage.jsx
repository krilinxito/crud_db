import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Alert,
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import {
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
} from '../api/operations.js';

const ResultTable = ({ rows }) => {
  if (!Array.isArray(rows) || rows.length === 0) {
    return <Typography variant="body2">Sin resultados.</Typography>;
  }

  const columns = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row || {}).forEach((key) => set.add(key));
      return set;
    }, new Set())
  );

  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column}>{column}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row?.id ?? index}>
              {columns.map((column) => (
                <TableCell key={column}>{row?.[column] ?? ''}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

ResultTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object),
};

ResultTable.defaultProps = {
  rows: [],
};

const initialStatus = {
  edadCliente: { loading: false, error: '', data: null },
  puestosPropietario: { loading: false, error: '', data: null },
  promedioPuesto: { loading: false, error: '', data: null },
  productosPorFecha: { loading: false, error: '', data: [] },
  pedidosCliente: { loading: false, error: '', data: null },
  ingresosPuesto: { loading: false, error: '', data: null },
  clasificacionPuestos: { loading: false, error: '', data: [] },
  propietariosPuestos: { loading: false, error: '', data: [] },
  reporteClientes: { loading: false, error: '', data: [] },
  auditoriaPedido: { loading: false, error: '', data: null },
  productoValidacion: { loading: false, error: '', data: null },
  ventaStock: { loading: false, error: '', data: null },
};

const extractErrorMessage = (error) =>
  error?.response?.data?.error || error?.message || 'Error inesperado.';

const OperationsPage = () => {
  const [status, setStatus] = useState(initialStatus);
  const [inputs, setInputs] = useState({
    edadCi: '',
    puestosCi: '',
    promedioPuesto: '',
    fechaProductos: '',
    pedidosCi: '',
    pedidosInicio: '',
    pedidosFin: '',
    ingresosPuesto: '',
    pedido: { ci_cliente: '', nropuesto: '', fecha: '', cod_producto: '', cantidad: '' },
    producto: { precio_venta: '', nombre: '' },
    venta: { cod_pedido: '', cod_producto: '', cantidad: '' },
  });

  const updateStatus = (key, next) => {
    setStatus((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...next },
    }));
  };

  const handleInputChange = (name) => (event) => {
    const { value } = event.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleNestedInputChange = (section, field) => (event) => {
    const { value } = event.target;
    setInputs((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleEdadCliente = async () => {
    updateStatus('edadCliente', { loading: true, error: '', data: null });
    try {
      const { data } = await getEdadCliente(inputs.edadCi);
      updateStatus('edadCliente', { data: data?.edad ?? null });
    } catch (error) {
      updateStatus('edadCliente', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('edadCliente', { loading: false });
    }
  };

  const handlePuestosPropietario = async () => {
    updateStatus('puestosPropietario', { loading: true, error: '', data: null });
    try {
      const { data } = await getCantidadPuestosPropietario(inputs.puestosCi);
      updateStatus('puestosPropietario', { data: data?.cantidad ?? 0 });
    } catch (error) {
      updateStatus('puestosPropietario', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('puestosPropietario', { loading: false });
    }
  };

  const handlePromedioVentas = async () => {
    updateStatus('promedioPuesto', { loading: true, error: '', data: null });
    try {
      const { data } = await getPromedioVentasPuesto(inputs.promedioPuesto);
      updateStatus('promedioPuesto', { data: data?.promedio ?? 0 });
    } catch (error) {
      updateStatus('promedioPuesto', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('promedioPuesto', { loading: false });
    }
  };

  const handleProductosPorFecha = async () => {
    updateStatus('productosPorFecha', { loading: true, error: '', data: [] });
    try {
      const { data } = await listarProductosPorFecha(inputs.fechaProductos);
      updateStatus('productosPorFecha', { data: Array.isArray(data) ? data : [] });
    } catch (error) {
      updateStatus('productosPorFecha', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('productosPorFecha', { loading: false });
    }
  };

  const handlePedidosCliente = async () => {
    updateStatus('pedidosCliente', { loading: true, error: '', data: null });
    try {
      const { data } = await contarPedidosCliente({
        ci: inputs.pedidosCi,
        inicio: inputs.pedidosInicio,
        fin: inputs.pedidosFin,
      });
      updateStatus('pedidosCliente', { data: data?.total ?? 0 });
    } catch (error) {
      updateStatus('pedidosCliente', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('pedidosCliente', { loading: false });
    }
  };

  const handleIngresosPuesto = async () => {
    updateStatus('ingresosPuesto', { loading: true, error: '', data: null });
    try {
      const { data } = await obtenerIngresosPuesto(inputs.ingresosPuesto);
      updateStatus('ingresosPuesto', { data: data?.total ?? 0 });
    } catch (error) {
      updateStatus('ingresosPuesto', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('ingresosPuesto', { loading: false });
    }
  };

  const handleClasificacionPuestos = async () => {
    updateStatus('clasificacionPuestos', { loading: true, error: '', data: [] });
    try {
      const { data } = await clasificarPuestosPorIngresos();
      updateStatus('clasificacionPuestos', { data: Array.isArray(data) ? data : [] });
    } catch (error) {
      updateStatus('clasificacionPuestos', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('clasificacionPuestos', { loading: false });
    }
  };

  const handlePropietariosPuestos = async () => {
    updateStatus('propietariosPuestos', { loading: true, error: '', data: [] });
    try {
      const { data } = await listarPropietariosYPuestos();
      updateStatus('propietariosPuestos', { data: Array.isArray(data) ? data : [] });
    } catch (error) {
      updateStatus('propietariosPuestos', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('propietariosPuestos', { loading: false });
    }
  };

  const handleReporteClientes = async () => {
    updateStatus('reporteClientes', { loading: true, error: '', data: [] });
    try {
      const { data } = await generarReporteClientes();
      updateStatus('reporteClientes', { data: Array.isArray(data) ? data : [] });
    } catch (error) {
      updateStatus('reporteClientes', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('reporteClientes', { loading: false });
    }
  };

  const handleCrearPedido = async () => {
    updateStatus('auditoriaPedido', { loading: true, error: '', data: null });
    const { ci_cliente, nropuesto, fecha, cod_producto, cantidad } = inputs.pedido;
    let detalles = [];
    if (cod_producto && cantidad) {
      const codProductoValue = Number(cod_producto);
      const cantidadValue = Number(cantidad);
      if (Number.isNaN(codProductoValue) || Number.isNaN(cantidadValue)) {
        updateStatus('auditoriaPedido', {
          loading: false,
          error: 'Cod. producto y cantidad deben ser numericos.',
        });
        return;
      }
      detalles = [{ cod_producto: codProductoValue, cantidad: cantidadValue }];
    }
    try {
      const { data } = await crearPedidoAuditoria({
        ci_cliente,
        nropuesto,
        fecha,
        detalles,
      });
      updateStatus('auditoriaPedido', { data });
    } catch (error) {
      updateStatus('auditoriaPedido', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('auditoriaPedido', { loading: false });
    }
  };

  const handleCrearProducto = async () => {
    updateStatus('productoValidacion', { loading: true, error: '', data: null });
    const priceValue = Number(inputs.producto.precio_venta);
    if (Number.isNaN(priceValue)) {
      updateStatus('productoValidacion', {
        loading: false,
        error: 'El precio debe ser un número válido.',
      });
      return;
    }
    const payload = {
      precio_venta: priceValue,
      nombre: inputs.producto.nombre || undefined,
    };
    try {
      const { data } = await crearProductoConValidacion(payload);
      updateStatus('productoValidacion', { data });
    } catch (error) {
      updateStatus('productoValidacion', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('productoValidacion', { loading: false });
    }
  };

  const handleRegistrarVenta = async () => {
    updateStatus('ventaStock', { loading: true, error: '', data: null });
    const quantityValue = Number(inputs.venta.cantidad);
    if (Number.isNaN(quantityValue)) {
      updateStatus('ventaStock', {
        loading: false,
        error: 'La cantidad debe ser un número válido.',
      });
      return;
    }
    const payload = {
      cod_pedido: inputs.venta.cod_pedido,
      cod_producto: inputs.venta.cod_producto,
      cantidad: quantityValue,
    };
    try {
      const { data } = await registrarVentaActualizarStock(payload);
      updateStatus('ventaStock', { data });
    } catch (error) {
      updateStatus('ventaStock', { error: extractErrorMessage(error) });
    } finally {
      updateStatus('ventaStock', { loading: false });
    }
  };

  return (
    <Box sx={{ py: 4 }}>
      <Stack spacing={4}>
        <Typography variant="h4" component="h1">
          Operaciones avanzadas
        </Typography>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Typography variant="h6">Funciones</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="CI del cliente"
                value={inputs.edadCi}
                onChange={handleInputChange('edadCi')}
              />
              <Button
                variant="contained"
                onClick={handleEdadCliente}
                disabled={!inputs.edadCi || status.edadCliente.loading}
              >
                Calcular edad
              </Button>
            </Stack>
            {status.edadCliente.error && <Alert severity="error">{status.edadCliente.error}</Alert>}
            {status.edadCliente.data !== null && (
              <Alert severity="success">Edad estimada: {status.edadCliente.data} anios.</Alert>
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="CI del propietario"
                value={inputs.puestosCi}
                onChange={handleInputChange('puestosCi')}
              />
              <Button
                variant="contained"
                onClick={handlePuestosPropietario}
                disabled={!inputs.puestosCi || status.puestosPropietario.loading}
              >
                Contar puestos
              </Button>
            </Stack>
            {status.puestosPropietario.error && (
              <Alert severity="error">{status.puestosPropietario.error}</Alert>
            )}
            {status.puestosPropietario.data !== null && (
              <Alert severity="info">
                Puestos asociados: {Number(status.puestosPropietario.data)}
              </Alert>
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Nro de puesto"
                value={inputs.promedioPuesto}
                onChange={handleInputChange('promedioPuesto')}
              />
              <Button
                variant="contained"
                onClick={handlePromedioVentas}
                disabled={!inputs.promedioPuesto || status.promedioPuesto.loading}
              >
                Promedio ventas
              </Button>
            </Stack>
            {status.promedioPuesto.error && (
              <Alert severity="error">{status.promedioPuesto.error}</Alert>
            )}
            {status.promedioPuesto.data !== null && (
              <Alert severity="info">
                Promedio diario: {Number(status.promedioPuesto.data).toFixed(2)}
              </Alert>
            )}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Typography variant="h6">Procedimientos almacenados</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Fecha"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={inputs.fechaProductos}
                onChange={handleInputChange('fechaProductos')}
              />
              <Button
                variant="contained"
                onClick={handleProductosPorFecha}
                disabled={!inputs.fechaProductos || status.productosPorFecha.loading}
              >
                Productos vendidos
              </Button>
            </Stack>
            {status.productosPorFecha.error && (
              <Alert severity="error">{status.productosPorFecha.error}</Alert>
            )}
            {!status.productosPorFecha.loading && status.productosPorFecha.data && (
              <ResultTable rows={status.productosPorFecha.data} />
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="CI cliente"
                value={inputs.pedidosCi}
                onChange={handleInputChange('pedidosCi')}
              />
              <TextField
                label="Inicio"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={inputs.pedidosInicio}
                onChange={handleInputChange('pedidosInicio')}
              />
              <TextField
                label="Fin"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={inputs.pedidosFin}
                onChange={handleInputChange('pedidosFin')}
              />
              <Button
                variant="contained"
                onClick={handlePedidosCliente}
                disabled={
                  !inputs.pedidosCi ||
                  !inputs.pedidosInicio ||
                  !inputs.pedidosFin ||
                  status.pedidosCliente.loading
                }
              >
                Contar pedidos
              </Button>
            </Stack>
            {status.pedidosCliente.error && (
              <Alert severity="error">{status.pedidosCliente.error}</Alert>
            )}
            {status.pedidosCliente.data !== null && (
              <Alert severity="info">Total pedidos: {Number(status.pedidosCliente.data)}</Alert>
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Nro de puesto"
                value={inputs.ingresosPuesto}
                onChange={handleInputChange('ingresosPuesto')}
              />
              <Button
                variant="contained"
                onClick={handleIngresosPuesto}
                disabled={!inputs.ingresosPuesto || status.ingresosPuesto.loading}
              >
                Ingresos totales
              </Button>
            </Stack>
            {status.ingresosPuesto.error && (
              <Alert severity="error">{status.ingresosPuesto.error}</Alert>
            )}
            {status.ingresosPuesto.data !== null && (
              <Alert severity="info">
                Ingresos acumulados: {Number(status.ingresosPuesto.data).toFixed(2)}
              </Alert>
            )}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Typography variant="h6">Cursores</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                onClick={handleClasificacionPuestos}
                disabled={status.clasificacionPuestos.loading}
              >
                Clasificar puestos por ingresos
              </Button>
            </Stack>
            {status.clasificacionPuestos.error && (
              <Alert severity="error">{status.clasificacionPuestos.error}</Alert>
            )}
            {!status.clasificacionPuestos.loading && (
              <ResultTable rows={status.clasificacionPuestos.data} />
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                onClick={handlePropietariosPuestos}
                disabled={status.propietariosPuestos.loading}
              >
                Propietarios y puestos
              </Button>
            </Stack>
            {status.propietariosPuestos.error && (
              <Alert severity="error">{status.propietariosPuestos.error}</Alert>
            )}
            {!status.propietariosPuestos.loading && (
              <ResultTable rows={status.propietariosPuestos.data} />
            )}
            <Divider />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                onClick={handleReporteClientes}
                disabled={status.reporteClientes.loading}
              >
                Generar reporte de clientes
              </Button>
            </Stack>
            {status.reporteClientes.error && (
              <Alert severity="error">{status.reporteClientes.error}</Alert>
            )}
            {!status.reporteClientes.loading && (
              <ResultTable rows={status.reporteClientes.data} />
            )}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Typography variant="h6">Triggers</Typography>
            <Typography variant="body2">
              Los triggers se ejecutan automáticamente al insertar registros. Usa los formularios
              siguientes para probarlos.
            </Typography>
            <Stack spacing={2}>
              <Typography variant="subtitle1">Auditoría de pedidos</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="CI cliente"
                  value={inputs.pedido.ci_cliente}
                  onChange={handleNestedInputChange('pedido', 'ci_cliente')}
                />
                <TextField
                  label="Nro puesto"
                  value={inputs.pedido.nropuesto}
                  onChange={handleNestedInputChange('pedido', 'nropuesto')}
                />
                <TextField
                  label="Fecha"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={inputs.pedido.fecha}
                  onChange={handleNestedInputChange('pedido', 'fecha')}
                />
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Cod. producto (opcional)"
                  value={inputs.pedido.cod_producto}
                  onChange={handleNestedInputChange('pedido', 'cod_producto')}
                />
                <TextField
                  label="Cantidad (opcional)"
                  value={inputs.pedido.cantidad}
                  onChange={handleNestedInputChange('pedido', 'cantidad')}
                />
              </Stack>
              <Button
                variant="contained"
                onClick={handleCrearPedido}
                disabled={
                  !inputs.pedido.ci_cliente ||
                  !inputs.pedido.nropuesto ||
                  !inputs.pedido.fecha ||
                  status.auditoriaPedido.loading
                }
              >
                Crear pedido auditado
              </Button>
              {status.auditoriaPedido.error && (
                <Alert severity="error">{status.auditoriaPedido.error}</Alert>
              )}
              {status.auditoriaPedido.data && (
                <Stack spacing={1}>
                  <Alert severity="success">
                    Pedido {status.auditoriaPedido.data.cod_pedido} insertado correctamente.
                  </Alert>
                  <Typography variant="subtitle2">Últimos registros en log_pedidos</Typography>
                  <ResultTable rows={status.auditoriaPedido.data.log} />
                </Stack>
              )}
            </Stack>
            <Divider />
            <Stack spacing={2}>
              <Typography variant="subtitle1">Validación de precio de producto</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Nombre (opcional)"
                  value={inputs.producto.nombre}
                  onChange={handleNestedInputChange('producto', 'nombre')}
                />
                <TextField
                  label="Precio de venta"
                  value={inputs.producto.precio_venta}
                  onChange={handleNestedInputChange('producto', 'precio_venta')}
                />
              </Stack>
              <Button
                variant="contained"
                onClick={handleCrearProducto}
                disabled={!inputs.producto.precio_venta || status.productoValidacion.loading}
              >
                Crear producto
              </Button>
              {status.productoValidacion.error && (
                <Alert severity="error">{status.productoValidacion.error}</Alert>
              )}
              {status.productoValidacion.data && (
                <Alert severity="success">
                  Producto {status.productoValidacion.data.cod_producto} registrado.
                </Alert>
              )}
            </Stack>
            <Divider />
            <Stack spacing={2}>
              <Typography variant="subtitle1">Actualizar stock (ventas)</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Cod. pedido"
                  value={inputs.venta.cod_pedido}
                  onChange={handleNestedInputChange('venta', 'cod_pedido')}
                />
                <TextField
                  label="Cod. producto"
                  value={inputs.venta.cod_producto}
                  onChange={handleNestedInputChange('venta', 'cod_producto')}
                />
                <TextField
                  label="Cantidad"
                  value={inputs.venta.cantidad}
                  onChange={handleNestedInputChange('venta', 'cantidad')}
                />
              </Stack>
              <Button
                variant="contained"
                onClick={handleRegistrarVenta}
                disabled={
                  !inputs.venta.cod_pedido ||
                  !inputs.venta.cod_producto ||
                  !inputs.venta.cantidad ||
                  status.ventaStock.loading
                }
              >
                Registrar venta
              </Button>
              {status.ventaStock.error && <Alert severity="error">{status.ventaStock.error}</Alert>}
              {status.ventaStock.data && (
                <Alert severity="success">
                  Stock actualizado. Stock actual: {status.ventaStock.data.stockActual ?? 'N/D'}
                </Alert>
              )}
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
};

export default OperationsPage;
