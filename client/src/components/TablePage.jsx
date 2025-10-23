import { useCallback, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import Swal from 'sweetalert2';
import api from '../api/client.js';

const getDefaultValue = (field) => {
  if (field.type === 'number') {
    return field.defaultValue ?? '';
  }
  if (field.type === 'date') {
    return field.defaultValue ?? '';
  }
  return field.defaultValue ?? '';
};

const formatDateValue = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toISOString().slice(0, 10);
};

const TablePage = ({
  title,
  endpoint,
  idFields,
  columns,
  formFields,
  relationActions = [],
  prepareCreateFormData,
  prepareEditFormData,
  renderFormFields,
  buildPayload,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedRow, setSelectedRow] = useState(null);
  const [relationState, setRelationState] = useState({
    open: false,
    title: '',
    columns: [],
    rows: [],
    error: '',
  });

  const buildItemPath = useCallback(
    (row) => {
      const keyParts = idFields.map((field) => row?.[field]);
      return [endpoint, ...keyParts].join('/');
    },
    [endpoint, idFields]
  );

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(endpoint);
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('No se pudieron cargar los datos.');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleOpenCreate = () => {
    const defaults = prepareCreateFormData
      ? prepareCreateFormData()
      : formFields.reduce((acc, field) => {
          acc[field.name] = getDefaultValue(field);
          return acc;
        }, {});
    setFormData(defaults);
    setSelectedRow(null);
    setIsEdit(false);
    setFormOpen(true);
  };

  const handleOpenEdit = (row) => {
    const values = prepareEditFormData
      ? prepareEditFormData(row)
      : formFields.reduce((acc, field) => {
          let value = row?.[field.name] ?? '';
          if (field.type === 'date') {
            value = formatDateValue(value);
          }
          acc[field.name] = value;
          return acc;
        }, {});
    setFormData(values);
    setSelectedRow(row);
    setIsEdit(true);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setSelectedRow(null);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const payload = buildPayload
      ? buildPayload(formData, { isEdit, selectedRow })
      : formFields.reduce((acc, field) => {
          if (field.readOnly) {
            return acc;
          }
          acc[field.name] = formData[field.name] ?? null;
          return acc;
        }, {});

    try {
      if (isEdit && selectedRow) {
        await api.put(buildItemPath(selectedRow), payload);
        await Swal.fire({
          title: 'Registro actualizado',
          text: 'Los cambios se guardaron correctamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
        });
      } else {
        await api.post(endpoint, payload);
        await Swal.fire({
          title: 'Registro creado',
          text: 'El registro se guardó correctamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
        });
      }
      handleCloseForm();
      fetchData();
    } catch (err) {
      await Swal.fire({
        title: 'Error',
        text: 'Ocurrió un error al guardar el registro.',
        icon: 'error',
        confirmButtonText: 'Aceptar',
      });
    }
  };

  const handleDelete = async (row) => {
    const { isConfirmed } = await Swal.fire({
      title: '¿Eliminar registro?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });
    if (!isConfirmed) return;
    try {
      await api.delete(buildItemPath(row));
      await Swal.fire({
        title: 'Registro eliminado',
        text: 'El registro fue eliminado correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
      });
      fetchData();
    } catch (err) {
      await Swal.fire({
        title: 'Error',
        text: 'No fue posible eliminar el registro.',
        icon: 'error',
        confirmButtonText: 'Aceptar',
      });
    }
  };

  const handleOpenRelation = async (action, row) => {
    setRelationState({ open: true, title: action.title, columns: action.columns, rows: [], error: '' });
    try {
      const { data } = await api.get(action.path(row));
      const normalized = Array.isArray(data) ? data : data ? [data] : [];
      setRelationState((prev) => ({ ...prev, rows: normalized }));
    } catch (err) {
      setRelationState((prev) => ({ ...prev, error: 'No se pudo obtener la información.' }));
    }
  };

  const handleCloseRelation = () => {
    setRelationState({ open: false, title: '', columns: [], rows: [], error: '' });
  };

  const rowKey = useCallback(
    (row) => idFields.map((field) => row?.[field]).join('_'),
    [idFields]
  );

  const formattedColumns = useMemo(
    () =>
      columns.map((column) => ({
        ...column,
        render: column.render
          ? column.render
          : (row) => {
              const value = row?.[column.field];
              if (column.type === 'date') {
                return value ? formatDateValue(value) : '';
              }
              if (column.format) {
                return column.format(value, row);
              }
              return value ?? '';
            },
      })),
    [columns]
  );

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5" component="h1">
          {title}
        </Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={handleOpenCreate}>
          Crear
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper>
        {loading ? (
          <Stack alignItems="center" justifyContent="center" sx={{ py: 6 }}>
            <CircularProgress />
          </Stack>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {formattedColumns.map((column) => (
                    <TableCell key={column.field}>{column.headerName}</TableCell>
                  ))}
                  <TableCell>Acciones</TableCell>
                  {relationActions.length > 0 && <TableCell>Relaciones</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={rowKey(row)}>
                    {formattedColumns.map((column) => (
                      <TableCell key={column.field}>{column.render(row)}</TableCell>
                    ))}
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton aria-label="editar" onClick={() => handleOpenEdit(row)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton aria-label="eliminar" color="error" onClick={() => handleDelete(row)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                    {relationActions.length > 0 && (
                      <TableCell>
                        <Stack direction="row" spacing={1} flexWrap="wrap">
                          {relationActions.map((action) => (
                            <Button
                              key={action.label}
                              size="small"
                              variant="outlined"
                              onClick={() => handleOpenRelation(action, row)}
                            >
                              {action.label}
                            </Button>
                          ))}
                        </Stack>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={formattedColumns.length + 2} align="center">
                      No hay registros disponibles.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog open={formOpen} onClose={handleCloseForm} fullWidth maxWidth="md">
        <DialogTitle>{isEdit ? 'Editar registro' : 'Crear registro'}</DialogTitle>
        <DialogContent dividers>
          {renderFormFields ? (
            renderFormFields({ formData, setFormData, handleFormChange, isEdit })
          ) : (
            <Box component="form" sx={{ display: 'grid', gap: 2, mt: 1 }}>
              {formFields.map((field) => (
                <TextField
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  type={field.type || 'text'}
                  value={formData[field.name] ?? ''}
                  onChange={handleFormChange}
                  required={field.required}
                  InputLabelProps={field.type === 'date' ? { shrink: true } : undefined}
                  fullWidth
                  disabled={isEdit && field.disableOnEdit}
                />
              ))}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseForm}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">
            Guardar
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={relationState.open} onClose={handleCloseRelation} fullWidth maxWidth="lg">
        <DialogTitle>{relationState.title}</DialogTitle>
        <DialogContent dividers>
          {relationState.error ? (
            <Alert severity="error">{relationState.error}</Alert>
          ) : (
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {relationState.columns.map((column) => (
                      <TableCell key={column.field}>{column.headerName}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {relationState.rows.map((relationRow, index) => (
                    <TableRow key={relationRow?.id ?? index}>
                      {relationState.columns.map((column) => {
                        const value = relationRow?.[column.field];
                        if (column.type === 'date') {
                          return <TableCell key={column.field}>{formatDateValue(value)}</TableCell>;
                        }
                        if (column.format) {
                          return <TableCell key={column.field}>{column.format(value, relationRow)}</TableCell>;
                        }
                        return <TableCell key={column.field}>{value ?? ''}</TableCell>;
                      })}
                    </TableRow>
                  ))}
                  {relationState.rows.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={relationState.columns.length} align="center">
                        No hay información disponible.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseRelation}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

TablePage.propTypes = {
  title: PropTypes.string.isRequired,
  endpoint: PropTypes.string.isRequired,
  idFields: PropTypes.arrayOf(PropTypes.string).isRequired,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      field: PropTypes.string.isRequired,
      headerName: PropTypes.string.isRequired,
      type: PropTypes.string,
      render: PropTypes.func,
      format: PropTypes.func,
    })
  ).isRequired,
  formFields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string,
      required: PropTypes.bool,
      defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      disableOnEdit: PropTypes.bool,
      readOnly: PropTypes.bool,
    })
  ).isRequired,
  relationActions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      path: PropTypes.func.isRequired,
      columns: PropTypes.arrayOf(
        PropTypes.shape({
          field: PropTypes.string.isRequired,
          headerName: PropTypes.string.isRequired,
          type: PropTypes.string,
          format: PropTypes.func,
        })
      ).isRequired,
    })
  ),
  prepareCreateFormData: PropTypes.func,
  prepareEditFormData: PropTypes.func,
  renderFormFields: PropTypes.func,
  buildPayload: PropTypes.func,
};

TablePage.defaultProps = {
  relationActions: [],
  prepareCreateFormData: undefined,
  prepareEditFormData: undefined,
  renderFormFields: undefined,
  buildPayload: undefined,
};

export default TablePage;
