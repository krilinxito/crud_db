import { CssBaseline, AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import { Routes, Route, Link as RouterLink } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import EntityPage from './pages/EntityPage.jsx';
import OperationsPage from './pages/OperationsPage.jsx';
import personaConfig from './config/personaConfig.jsx';

const baseEntityConfigs = [
  {
    path: '/personas',
    label: 'Personas',
    title: 'Personas',
    endpoint: 'personas',
    idFields: ['ci'],
    columns: [
      { field: 'ci', headerName: 'CI' },
      { field: 'paterno', headerName: 'Paterno' },
      { field: 'materno', headerName: 'Materno' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'fecha_nac', headerName: 'Fecha nacimiento', type: 'date' },
      { field: 'sexo', headerName: 'Sexo' },
      { field: 'telefono', headerName: 'Teléfono' },
      { field: 'direccion', headerName: 'Dirección' },
    ],
    formFields: [
      { name: 'ci', label: 'CI', required: true, disableOnEdit: true },
      { name: 'paterno', label: 'Apellido paterno', required: true },
      { name: 'materno', label: 'Apellido materno', required: true },
      { name: 'nombre', label: 'Nombre', required: true },
      { name: 'fecha_nac', label: 'Fecha de nacimiento', type: 'date', required: true },
      { name: 'sexo', label: 'Sexo', required: true },
      { name: 'telefono', label: 'Teléfono' },
      { name: 'direccion', label: 'Dirección' },
    ],
  },
  {
    path: '/clientes',
    label: 'Clientes',
    title: 'Clientes',
    endpoint: 'clientes',
    idFields: ['ci_cliente'],
    columns: [
      { field: 'ci_cliente', headerName: 'CI Cliente' },
      { field: 'categoria', headerName: 'Categoría' },
      { field: 'fecha_registro', headerName: 'Fecha registro', type: 'date' },
      { field: 'paterno', headerName: 'Paterno' },
      { field: 'materno', headerName: 'Materno' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'telefono', headerName: 'Teléfono' },
    ],
    formFields: [
      { name: 'ci_cliente', label: 'CI cliente', required: true, disableOnEdit: true },
      { name: 'categoria', label: 'Categoría', required: true },
      { name: 'fecha_registro', label: 'Fecha registro', type: 'date', required: true },
    ],
    relationActions: [
      {
        label: 'Pedidos',
        title: 'Pedidos del cliente',
        path: (row) => `clientes/${row.ci_cliente}/pedidos`,
        columns: [
          { field: 'cod_pedido', headerName: 'Código pedido' },
          { field: 'fecha', headerName: 'Fecha', type: 'date' },
          { field: 'nropuesto', headerName: 'Nro Puesto' },
        ],
      },
    ],
  },
  {
    path: '/propietarios',
    label: 'Propietarios',
    title: 'Propietarios',
    endpoint: 'propietarios',
    idFields: ['ci_propietario'],
    columns: [
      { field: 'ci_propietario', headerName: 'CI Propietario' },
      { field: 'nroLicencia', headerName: 'Nro Licencia' },
      { field: 'paterno', headerName: 'Paterno' },
      { field: 'materno', headerName: 'Materno' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'telefono', headerName: 'Teléfono' },
    ],
    formFields: [
      { name: 'ci_propietario', label: 'CI propietario', required: true, disableOnEdit: true },
      { name: 'nroLicencia', label: 'Número de licencia', required: true },
    ],
    relationActions: [
      {
        label: 'Puestos',
        title: 'Puestos del propietario',
        path: (row) => `propietarios/${row.ci_propietario}/puestos`,
        columns: [
          { field: 'nropuesto', headerName: 'Nro Puesto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'area', headerName: 'Área' },
          { field: 'fecha_registro', headerName: 'Fecha registro', type: 'date' },
          { field: 'cod_sector', headerName: 'Código sector' },
        ],
      },
      {
        label: 'Empleados',
        title: 'Empleados contratados',
        path: (row) => `propietarios/${row.ci_propietario}/empleados`,
        columns: [
          { field: 'ci_empleado', headerName: 'CI Empleado' },
          { field: 'estado', headerName: 'Estado' },
          { field: 'paterno', headerName: 'Paterno' },
          { field: 'materno', headerName: 'Materno' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'fecha_contratacion', headerName: 'Fecha contratación', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/proveedores',
    label: 'Proveedores',
    title: 'Proveedores',
    endpoint: 'proveedores',
    idFields: ['ci_proveedor'],
    columns: [
      { field: 'ci_proveedor', headerName: 'CI Proveedor' },
      { field: 'razon_social', headerName: 'Razón social' },
      { field: 'tipo', headerName: 'Tipo' },
      { field: 'paterno', headerName: 'Paterno' },
      { field: 'materno', headerName: 'Materno' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'telefono', headerName: 'Teléfono' },
    ],
    formFields: [
      { name: 'ci_proveedor', label: 'CI proveedor', required: true, disableOnEdit: true },
      { name: 'razon_social', label: 'Razón social', required: true },
      { name: 'tipo', label: 'Tipo', required: true },
    ],
    relationActions: [
      {
        label: 'Productos',
        title: 'Productos suministrados',
        path: (row) => `proveedores/${row.ci_proveedor}/productos`,
        columns: [
          { field: 'cod_producto', headerName: 'Código producto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'precio_adquisicion', headerName: 'Precio adquisición' },
          { field: 'cantidad', headerName: 'Cantidad' },
          { field: 'fecha_entrega', headerName: 'Fecha entrega', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/empleados',
    label: 'Empleados',
    title: 'Empleados',
    endpoint: 'empleados',
    idFields: ['ci_empleado'],
    columns: [
      { field: 'ci_empleado', headerName: 'CI Empleado' },
      { field: 'estado', headerName: 'Estado' },
      { field: 'paterno', headerName: 'Paterno' },
      { field: 'materno', headerName: 'Materno' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'telefono', headerName: 'Teléfono' },
    ],
    formFields: [
      { name: 'ci_empleado', label: 'CI empleado', required: true, disableOnEdit: true },
      { name: 'estado', label: 'Estado', required: true },
    ],
    relationActions: [
      {
        label: 'Puestos',
        title: 'Puestos en los que trabaja',
        path: (row) => `empleados/${row.ci_empleado}/puestos`,
        columns: [
          { field: 'nropuesto', headerName: 'Nro Puesto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'rol', headerName: 'Rol' },
          { field: 'horario', headerName: 'Horario' },
          { field: 'salario', headerName: 'Salario' },
          { field: 'fecha', headerName: 'Fecha', type: 'date' },
        ],
      },
      {
        label: 'Propietarios',
        title: 'Propietarios que lo contratan',
        path: (row) => `empleados/${row.ci_empleado}/propietarios`,
        columns: [
          { field: 'ci_propietario', headerName: 'CI Propietario' },
          { field: 'nroLicencia', headerName: 'Nro Licencia' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'paterno', headerName: 'Paterno' },
          { field: 'materno', headerName: 'Materno' },
          { field: 'fecha_contratacion', headerName: 'Fecha contratación', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/pisos',
    label: 'Pisos',
    title: 'Pisos',
    endpoint: 'pisos',
    idFields: ['nro_piso'],
    columns: [
      { field: 'nro_piso', headerName: 'Nro Piso' },
      { field: 'area', headerName: 'Área' },
      { field: 'servicio', headerName: 'Servicio' },
    ],
    formFields: [
      { name: 'nro_piso', label: 'Nro piso', required: true, disableOnEdit: true },
      { name: 'area', label: 'Área', required: true },
      { name: 'servicio', label: 'Servicio', required: true },
    ],
    relationActions: [
      {
        label: 'Sectores',
        title: 'Sectores del piso',
        path: (row) => `pisos/${row.nro_piso}/sectores`,
        columns: [
          { field: 'cod_sector', headerName: 'Código sector' },
          { field: 'nombre_s', headerName: 'Nombre' },
          { field: 'tipo', headerName: 'Tipo' },
          { field: 'descripcion', headerName: 'Descripción' },
        ],
      },
    ],
  },
  {
    path: '/sectores',
    label: 'Sectores',
    title: 'Sectores',
    endpoint: 'sectores',
    idFields: ['cod_sector'],
    columns: [
      { field: 'cod_sector', headerName: 'Código sector' },
      { field: 'nombre_s', headerName: 'Nombre' },
      { field: 'tipo', headerName: 'Tipo' },
      { field: 'descripcion', headerName: 'Descripción' },
      { field: 'ubicacion', headerName: 'Ubicación' },
      { field: 'nro_piso', headerName: 'Nro Piso' },
    ],
    formFields: [
      { name: 'cod_sector', label: 'Código sector', required: true, disableOnEdit: true },
      { name: 'nombre_s', label: 'Nombre sector', required: true },
      { name: 'tipo', label: 'Tipo', required: true },
      { name: 'descripcion', label: 'Descripción' },
      { name: 'ubicacion', label: 'Ubicación' },
      { name: 'nro_piso', label: 'Nro piso', required: true },
    ],
    relationActions: [
      {
        label: 'Puestos',
        title: 'Puestos del sector',
        path: (row) => `sectores/${row.cod_sector}/puestos`,
        columns: [
          { field: 'nropuesto', headerName: 'Nro Puesto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'area', headerName: 'Área' },
          { field: 'fecha_registro', headerName: 'Fecha registro', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/puestos',
    label: 'Puestos',
    title: 'Puestos',
    endpoint: 'puestos',
    idFields: ['nropuesto'],
    columns: [
      { field: 'nropuesto', headerName: 'Nro Puesto' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'area', headerName: 'Área' },
      { field: 'fecha_registro', headerName: 'Fecha registro', type: 'date' },
      { field: 'ci_propietario', headerName: 'CI Propietario' },
      { field: 'cod_sector', headerName: 'Código sector' },
    ],
    formFields: [
      { name: 'nropuesto', label: 'Nro puesto', required: true, disableOnEdit: true },
      { name: 'nombre', label: 'Nombre', required: true },
      { name: 'area', label: 'Área', required: true },
      { name: 'fecha_registro', label: 'Fecha registro', type: 'date', required: true },
      { name: 'ci_propietario', label: 'CI propietario', required: true },
      { name: 'cod_sector', label: 'Código sector', required: true },
    ],
    relationActions: [
      {
        label: 'Pedidos',
        title: 'Pedidos del puesto',
        path: (row) => `puestos/${row.nropuesto}/pedidos`,
        columns: [
          { field: 'cod_pedido', headerName: 'Código pedido' },
          { field: 'fecha', headerName: 'Fecha', type: 'date' },
          { field: 'ci_cliente', headerName: 'CI Cliente' },
        ],
      },
      {
        label: 'Productos',
        title: 'Productos expendidos',
        path: (row) => `puestos/${row.nropuesto}/productos`,
        columns: [
          { field: 'cod_producto', headerName: 'Código producto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'stock', headerName: 'Stock' },
        ],
      },
      {
        label: 'Empleados',
        title: 'Empleados asignados',
        path: (row) => `puestos/${row.nropuesto}/empleados`,
        columns: [
          { field: 'ci_empleado', headerName: 'CI Empleado' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'rol', headerName: 'Rol' },
          { field: 'horario', headerName: 'Horario' },
          { field: 'salario', headerName: 'Salario' },
          { field: 'fecha', headerName: 'Fecha', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/productos',
    label: 'Productos',
    title: 'Productos',
    endpoint: 'productos',
    idFields: ['cod_producto'],
    columns: [
      { field: 'cod_producto', headerName: 'Código producto' },
      { field: 'nombre', headerName: 'Nombre' },
      { field: 'precio_venta', headerName: 'Precio venta' },
      { field: 'descripcion', headerName: 'Descripción' },
      { field: 'marca', headerName: 'Marca' },
      { field: 'categoria', headerName: 'Categoría' },
      { field: 'unid_medida', headerName: 'Unidad de medida' },
      { field: 'fecha_venc', headerName: 'Fecha vencimiento', type: 'date' },
    ],
    formFields: [
      { name: 'cod_producto', label: 'Código producto', required: true, disableOnEdit: true },
      { name: 'nombre', label: 'Nombre', required: true },
      { name: 'precio_venta', label: 'Precio venta', required: true, type: 'number' },
      { name: 'descripcion', label: 'Descripción' },
      { name: 'marca', label: 'Marca' },
      { name: 'categoria', label: 'Categoría' },
      { name: 'unid_medida', label: 'Unidad de medida' },
      { name: 'fecha_venc', label: 'Fecha vencimiento', type: 'date' },
    ],
    relationActions: [
      {
        label: 'Puestos',
        title: 'Puestos que expenden el producto',
        path: (row) => `productos/${row.cod_producto}/puestos`,
        columns: [
          { field: 'nropuesto', headerName: 'Nro Puesto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'area', headerName: 'Área' },
          { field: 'stock', headerName: 'Stock' },
        ],
      },
      {
        label: 'Pedidos',
        title: 'Pedidos que contienen el producto',
        path: (row) => `productos/${row.cod_producto}/pedidos`,
        columns: [
          { field: 'cod_pedido', headerName: 'Código pedido' },
          { field: 'fecha', headerName: 'Fecha', type: 'date' },
          { field: 'cantidad', headerName: 'Cantidad' },
        ],
      },
      {
        label: 'Proveedores',
        title: 'Proveedores del producto',
        path: (row) => `productos/${row.cod_producto}/proveedores`,
        columns: [
          { field: 'ci_proveedor', headerName: 'CI Proveedor' },
          { field: 'razon_social', headerName: 'Razón social' },
          { field: 'precio_adquisicion', headerName: 'Precio adquisición' },
          { field: 'cantidad', headerName: 'Cantidad' },
          { field: 'fecha_entrega', headerName: 'Fecha entrega', type: 'date' },
        ],
      },
    ],
  },
  {
    path: '/pedidos',
    label: 'Pedidos',
    title: 'Pedidos',
    endpoint: 'pedidos',
    idFields: ['cod_pedido'],
    columns: [
      { field: 'cod_pedido', headerName: 'Código pedido' },
      { field: 'fecha', headerName: 'Fecha', type: 'date' },
      { field: 'ci_cliente', headerName: 'CI Cliente' },
      { field: 'nropuesto', headerName: 'Nro Puesto' },
    ],
    formFields: [
      { name: 'cod_pedido', label: 'Código pedido', required: true, disableOnEdit: true },
      { name: 'fecha', label: 'Fecha', type: 'date', required: true },
      { name: 'ci_cliente', label: 'CI cliente', required: true },
      { name: 'nropuesto', label: 'Nro puesto', required: true },
    ],
    relationActions: [
      {
        label: 'Productos',
        title: 'Productos contenidos',
        path: (row) => `pedidos/${row.cod_pedido}/productos`,
        columns: [
          { field: 'cod_producto', headerName: 'Código producto' },
          { field: 'nombre', headerName: 'Nombre' },
          { field: 'cantidad', headerName: 'Cantidad' },
        ],
      },
    ],
  },
  {
    path: '/expende',
    label: 'Expende',
    title: 'Expende (Puesto - Producto)',
    endpoint: 'expende',
    idFields: ['nropuesto', 'cod_producto'],
    columns: [
      { field: 'nropuesto', headerName: 'Nro Puesto' },
      { field: 'cod_producto', headerName: 'Código producto' },
      { field: 'stock', headerName: 'Stock' },
    ],
    formFields: [
      { name: 'nropuesto', label: 'Nro puesto', required: true, disableOnEdit: true },
      { name: 'cod_producto', label: 'Código producto', required: true, disableOnEdit: true },
      { name: 'stock', label: 'Stock', required: true, type: 'number' },
    ],
  },
  {
    path: '/provee',
    label: 'Provee',
    title: 'Provee (Producto - Proveedor)',
    endpoint: 'provee',
    idFields: ['cod_producto', 'ci_proveedor'],
    columns: [
      { field: 'cod_producto', headerName: 'Código producto' },
      { field: 'ci_proveedor', headerName: 'CI Proveedor' },
      { field: 'precio_adquisicion', headerName: 'Precio adquisición' },
      { field: 'cantidad', headerName: 'Cantidad' },
      { field: 'fecha_entrega', headerName: 'Fecha entrega', type: 'date' },
    ],
    formFields: [
      { name: 'cod_producto', label: 'Código producto', required: true, disableOnEdit: true },
      { name: 'ci_proveedor', label: 'CI proveedor', required: true, disableOnEdit: true },
      { name: 'precio_adquisicion', label: 'Precio adquisición', required: true, type: 'number' },
      { name: 'cantidad', label: 'Cantidad', required: true, type: 'number' },
      { name: 'fecha_entrega', label: 'Fecha entrega', type: 'date', required: true },
    ],
  },
  {
    path: '/contiene',
    label: 'Contiene',
    title: 'Contiene (Producto - Pedido)',
    endpoint: 'contiene',
    idFields: ['cod_producto', 'cod_pedido'],
    columns: [
      { field: 'cod_producto', headerName: 'Código producto' },
      { field: 'cod_pedido', headerName: 'Código pedido' },
      { field: 'cantidad', headerName: 'Cantidad' },
    ],
    formFields: [
      { name: 'cod_producto', label: 'Código producto', required: true, disableOnEdit: true },
      { name: 'cod_pedido', label: 'Código pedido', required: true, disableOnEdit: true },
      { name: 'cantidad', label: 'Cantidad', required: true, type: 'number' },
    ],
  },
  {
    path: '/trabaja',
    label: 'Trabaja',
    title: 'Trabaja (Puesto - Empleado)',
    endpoint: 'trabaja',
    idFields: ['nropuesto', 'ci_empleado'],
    columns: [
      { field: 'nropuesto', headerName: 'Nro Puesto' },
      { field: 'ci_empleado', headerName: 'CI Empleado' },
      { field: 'fecha', headerName: 'Fecha', type: 'date' },
      { field: 'salario', headerName: 'Salario' },
      { field: 'rol', headerName: 'Rol' },
      { field: 'horario', headerName: 'Horario' },
    ],
    formFields: [
      { name: 'nropuesto', label: 'Nro puesto', required: true, disableOnEdit: true },
      { name: 'ci_empleado', label: 'CI empleado', required: true, disableOnEdit: true },
      { name: 'fecha', label: 'Fecha', type: 'date', required: true },
      { name: 'salario', label: 'Salario', required: true, type: 'number' },
      { name: 'rol', label: 'Rol', required: true },
      { name: 'horario', label: 'Horario', required: true },
    ],
  },
  {
    path: '/emplea',
    label: 'Emplea',
    title: 'Emplea (Propietario - Empleado)',
    endpoint: 'emplea',
    idFields: ['ci_propietario', 'ci_empleado'],
    columns: [
      { field: 'ci_propietario', headerName: 'CI Propietario' },
      { field: 'ci_empleado', headerName: 'CI Empleado' },
      { field: 'fecha_contratacion', headerName: 'Fecha contratación', type: 'date' },
    ],
    formFields: [
      { name: 'ci_propietario', label: 'CI propietario', required: true, disableOnEdit: true },
      { name: 'ci_empleado', label: 'CI empleado', required: true, disableOnEdit: true },
      { name: 'fecha_contratacion', label: 'Fecha contratación', type: 'date', required: true },
    ],
  },
];

const entityConfigs = [
  personaConfig,
  ...baseEntityConfigs.filter((config) =>
    !['/personas', '/clientes', '/proveedores', '/propietarios', '/empleados'].includes(config.path)
  ),
];

const App = () => (
  <>
    <CssBaseline />
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: 'inherit', textDecoration: 'none' }}
        >
          CRUD BD
        </Typography>
      </Toolbar>
    </AppBar>
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Routes>
          <Route path="/" element={<HomePage entities={entityConfigs} />} />
          {entityConfigs.map((config) => (
            <Route
              key={config.path}
              path={config.path}
              element={<EntityPage {...config} />}
            />
          ))}
          <Route path="/operaciones" element={<OperationsPage />} />
          <Route path="*" element={<HomePage entities={entityConfigs} />} />
        </Routes>
      </Container>
    </Box>
  </>
);

export default App;
