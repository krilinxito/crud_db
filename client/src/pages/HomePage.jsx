import PropTypes from 'prop-types';
import { Box, Grid2, Paper, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const HomePage = ({ entities }) => (
  <Box>
    <Paper sx={{ p: 4, mb: 4 }}>
      <Typography variant='h4' component='h1' gutterBottom>
        Mercado Central
      </Typography>
      <Typography variant='body1'>
        Este es el panel del la base de datos del mercado central
      </Typography>
    </Paper>

    <Grid2 container spacing={2}>
      <Grid2 item xs={12}>
        <Button
          component={RouterLink}
          to="/operaciones"
          variant='outlined'
          fullWidth
          sx={{ py: 2 }}
        >
          Operaciones avanzadas
        </Button>
      </Grid2>
      {entities.map((entity) => (
        <Grid2 item key={entity.path} xs={12} sm={6} md={4} lg={3}>
          <Button
            component={RouterLink}
            to={entity.path}
            variant='contained'
            fullWidth
            sx={{ py: 2 }}
          >
            {entity.label}
          </Button>
        </Grid2>
      ))}
    </Grid2>
  </Box>
);

HomePage.propTypes = {
  entities: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default HomePage;
