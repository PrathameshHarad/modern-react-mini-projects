const TextAreaInput = ({ label, name, value, onChange, required }) => {
  return (
    <div className="mb-4">
      <label htmlFor="description" className="block font-semibold">
        {label}
      </label>
      <textarea
        name={name}
        type="text"
        className="w-full p-2 border rounded-lg"
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default TextAreaInput;
