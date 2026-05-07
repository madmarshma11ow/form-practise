export function InputField({
  id,
  label,
  type,
  placeholder,
  name,
  onChange,
  value,
}) {
  return (
    <>
      <label htmlFor={id}>{label}:</label>
      <input
        id={id}
        className='registration-form__input input'
        type={type}
        placeholder={placeholder}
        name={name}
        onChange={onChange}
        value={value}
      />
    </>
  );
}
