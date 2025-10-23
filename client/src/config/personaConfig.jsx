import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

const PERSONA_FORM_FIELDS = [
  { name: 'ci', label: 'CI', required: true, disableOnEdit: true },
  { name: 'paterno', label: 'Apellido paterno', required: true },
  { name: 'materno', label: 'Apellido materno', required: true },
  { name: 'nombre', label: 'Nombre', required: true },
  { name: 'fecha_nac', label: 'Fecha de nacimiento', type: 'date', required: true },
  { name: 'sexo', label: 'Sexo', required: true },
  { name: 'telefono', label: 'Telefono' },
  { name: 'direccion', label: 'Direccion' },
];

const SPECIALIZATION_SECTIONS = [
  {
    key: 'cliente',
    label: 'Cliente',
    fields: [
      { name: 'categoria', label: 'Categoria', required: true },
      { name: 'fecha_registro', label: 'Fecha de registro', type: 'date', required: true },
    ],
  },
  {
    key: 'proveedor',
    label: 'Proveedor',
    fields: [
      { name: 'razon_social', label: 'Razon social', required: true },
      { name: 'tipo', label: 'Tipo', required: true },
    ],
  },
  {
    key: 'empleado',
    label: 'Empleado',
    fields: [{ name: 'estado', label: 'Estado', required: true }],
  },
  {
    key: 'propietario',
    label: 'Propietario',
    fields: [{ name: 'nroLicencia', label: 'Numero de licencia', required: true }],
  },
];

const toInputDate = (value) => {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toISOString().slice(0, 10);
};

const emptyToNull = (value) => (value === undefined || value === null || value === '' ? null : value);

const createSpecializationDefaults = () =>
  SPECIALIZATION_SECTIONS.reduce((acc, section) => {
    acc[section.key] = section.fields.reduce(
      (sectionAcc, field) => ({ ...sectionAcc, [field.name]: '' }),
      { enabled: false }
    );
    return acc;
  }, {});

const prepareCreateFormData = () => ({
  ci: '',
  paterno: '',
  materno: '',
  nombre: '',
  fecha_nac: '',
  sexo: '',
  telefono: '',
  direccion: '',
  specializations: createSpecializationDefaults(),
});

const prepareEditFormData = (row = {}) => {
  const base = {
    ci: row.ci ?? '',
    paterno: row.paterno ?? '',
    materno: row.materno ?? '',
    nombre: row.nombre ?? '',
    fecha_nac: toInputDate(row.fecha_nac),
    sexo: row.sexo ?? '',
    telefono: row.telefono ?? '',
    direccion: row.direccion ?? '',
  };

  const defaults = createSpecializationDefaults();

  defaults.cliente = {
    ...defaults.cliente,
    enabled: Boolean(row.es_cliente),
    categoria: row.cliente_categoria ?? '',
    fecha_registro: toInputDate(row.cliente_fecha_registro),
  };

  defaults.proveedor = {
    ...defaults.proveedor,
    enabled: Boolean(row.es_proveedor),
    razon_social: row.proveedor_razon_social ?? '',
    tipo: row.proveedor_tipo ?? '',
  };

  defaults.empleado = {
    ...defaults.empleado,
    enabled: Boolean(row.es_empleado),
    estado: row.empleado_estado ?? '',
  };

  defaults.propietario = {
    ...defaults.propietario,
    enabled: Boolean(row.es_propietario),
    nroLicencia: row.propietario_nroLicencia ?? '',
  };

  return {
    ...base,
    specializations: defaults,
  };
};

const renderPersonaFormFields = ({ formData, setFormData, handleFormChange, isEdit }) => {
  const toggleSpecialization = (key) => (event) => {
    const { checked } = event.target;
    setFormData((prev) => {
      const defaults = createSpecializationDefaults();
      const current = prev.specializations?.[key] ?? defaults[key];
      return {
        ...prev,
        specializations: {
          ...prev.specializations,
          [key]: checked ? { ...current, enabled: true } : { ...defaults[key] },
        },
      };
    });
  };

  const handleSpecializationFieldChange = (key, fieldName) => (event) => {
    const { value } = event.target;
    setFormData((prev) => ({
      ...prev,
      specializations: {
        ...prev.specializations,
        [key]: {
          ...prev.specializations[key],
          [fieldName]: value,
        },
      },
    }));
  };

  return (
    <Stack spacing={3} sx={{ mt: 1 }}>
      <Box sx={{ display: 'grid', gap: 2 }}>
        {PERSONA_FORM_FIELDS.map((field) => (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type || 'text'}
            value={formData[field.name] ?? ''}
            onChange={handleFormChange}
            required={field.required}
            InputLabelProps={field.type === 'date' ? { shrink: true } : undefined}
            disabled={isEdit && field.disableOnEdit}
          />
        ))}
      </Box>
      <Divider />
      <Stack spacing={2}>
        <Typography variant="subtitle1">Especializaciones</Typography>
        {SPECIALIZATION_SECTIONS.map((section) => {
          const sectionState = formData.specializations?.[section.key] ?? {};
          return (
            <Paper key={section.key} variant="outlined" sx={{ p: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={Boolean(sectionState.enabled)}
                    onChange={toggleSpecialization(section.key)}
                  />
                }
                label={section.label}
              />
              {sectionState.enabled && (
                <Box sx={{ display: 'grid', gap: 2, mt: 2 }}>
                  {section.fields.map((field) => (
                    <TextField
                      key={field.name}
                      name={field.name}
                      label={field.label}
                      type={field.type || 'text'}
                      value={sectionState[field.name] ?? ''}
                      onChange={handleSpecializationFieldChange(section.key, field.name)}
                      required={field.required}
                      InputLabelProps={field.type === 'date' ? { shrink: true } : undefined}
                    />
                  ))}
                </Box>
              )}
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
};

const buildSpecializationPayload = (formData, key) => {
  const section = formData.specializations?.[key];
  if (!section || !section.enabled) {
    return null;
  }

  const sectionDefinition = SPECIALIZATION_SECTIONS.find((item) => item.key === key);
  if (!sectionDefinition) {
    return null;
  }
  return sectionDefinition.fields.reduce(
    (acc, field) => ({
      ...acc,
      [field.name]: emptyToNull(section[field.name]),
    }),
    {}
  );
};

const buildPersonaPayload = (formData) => ({
  ci: formData.ci,
  paterno: formData.paterno,
  materno: formData.materno,
  nombre: formData.nombre,
  fecha_nac: formData.fecha_nac || null,
  sexo: formData.sexo,
  telefono: formData.telefono || null,
  direccion: formData.direccion || null,
  cliente: buildSpecializationPayload(formData, 'cliente'),
  proveedor: buildSpecializationPayload(formData, 'proveedor'),
  empleado: buildSpecializationPayload(formData, 'empleado'),
  propietario: buildSpecializationPayload(formData, 'propietario'),
});

const PersonaRolesButton = ({ row }) => {
  const [open, setOpen] = useState(false);

  const roleSummaries = SPECIALIZATION_SECTIONS.map((section) => {
    const enabled = Boolean(row[`es_${section.key}`]);
    const values = section.fields.map((field) => {
      const rawValue = row[`${section.key}_${field.name}`];
      const value = field.type === 'date' ? toInputDate(rawValue) : rawValue;
      return { label: field.label, value };
    });
    return { ...section, enabled, values };
  });

  const hasRoles = roleSummaries.some((summary) => summary.enabled);

  return (
    <>
      <Button size="small" variant="outlined" onClick={() => setOpen(true)}>
        Ver detalles
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Especializaciones</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            {roleSummaries.map((section) => {
              if (!section.enabled) {
                return null;
              }
              return (
                <Paper key={section.key} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>
                    {section.label}
                  </Typography>
                  <Stack spacing={1}>
                    {section.values.map((field) => (
                      <Typography key={field.label} variant="body2">
                        <strong>{field.label}:</strong> {field.value || 'Sin dato'}
                      </Typography>
                    ))}
                  </Stack>
                </Paper>
              );
            })}
            {!hasRoles && <Typography variant="body2">La persona no tiene roles asignados.</Typography>}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

PersonaRolesButton.propTypes = {
  row: PropTypes.object.isRequired,
};

const personaColumns = [
  { field: 'ci', headerName: 'CI' },
  { field: 'paterno', headerName: 'Paterno' },
  { field: 'materno', headerName: 'Materno' },
  { field: 'nombre', headerName: 'Nombre' },
  { field: 'fecha_nac', headerName: 'Fecha nacimiento', type: 'date' },
  { field: 'sexo', headerName: 'Sexo' },
  { field: 'telefono', headerName: 'Telefono' },
  { field: 'direccion', headerName: 'Direccion' },
  {
    field: 'roles',
    headerName: 'Roles',
    render: (row) => <PersonaRolesButton row={row} />,
  },
];

const personaConfig = {
  path: '/personas',
  label: 'Personas',
  title: 'Personas',
  endpoint: 'personas',
  idFields: ['ci'],
  columns: personaColumns,
  formFields: PERSONA_FORM_FIELDS,
  prepareCreateFormData,
  prepareEditFormData,
  renderFormFields: renderPersonaFormFields,
  buildPayload: buildPersonaPayload,
};

export default personaConfig;
