import PropTypes from "prop-types";

function CheckBox({ id, label, name = id, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-defaultBlack" htmlFor={id}>
      <input
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        type="checkbox"
        className="h-4 w-4 rounded cursor-pointer border-gray-02 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      />
      {label}
    </label>
  );
}

CheckBox.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.node.isRequired,
  name: PropTypes.string,
  checked: PropTypes.bool,
  onChange: PropTypes.func,
};

export default CheckBox;
