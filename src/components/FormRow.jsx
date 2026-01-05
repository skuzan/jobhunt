const FormRow = ({ label, name, value, onChange, type = 'text', placeholder }) => {
  return (
    <label className="form-row">
      <span>{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </label>
  );
};

export default FormRow;
