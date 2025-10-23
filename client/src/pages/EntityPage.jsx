import PropTypes from 'prop-types';
import TablePage from '../components/TablePage.jsx';

const EntityPage = (props) => <TablePage {...props} />;

EntityPage.propTypes = {
  title: PropTypes.string.isRequired,
  endpoint: PropTypes.string.isRequired,
  idFields: PropTypes.arrayOf(PropTypes.string).isRequired,
  columns: PropTypes.array.isRequired,
  formFields: PropTypes.array.isRequired,
  relationActions: PropTypes.array,
  prepareCreateFormData: PropTypes.func,
  prepareEditFormData: PropTypes.func,
  renderFormFields: PropTypes.func,
  buildPayload: PropTypes.func,
};

export default EntityPage;
