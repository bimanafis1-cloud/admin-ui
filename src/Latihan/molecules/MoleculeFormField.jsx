import PropTypes from "prop-types";
import AtomInput from "../atoms/AtomInput.jsx";
import AtomLabel from "../atoms/AtomLabel.jsx";

function MoleculeFormField({
  id,
  label,
  name,
  onChange,
  placeholder,
  required = false,
  type = "text",
  value,
}) {
  return (
    <div>
      <AtomLabel htmlFor={id}>{label}</AtomLabel>
      <AtomInput
        id={id}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </div>
  );
}

MoleculeFormField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  name: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
};

export default MoleculeFormField;
