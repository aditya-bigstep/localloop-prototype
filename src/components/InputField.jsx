// REUSABLE COMPONENT: InputField
// A label and an input together. Used in the login form.
// PROPS:
//   label    - the text shown above the input
//   type     - "text" or "password"
//   value    - the current text (comes from the parent's state)
//   onChange - the function to run when the user types
function InputField({ label, type = "text", value, onChange }) {
  return (
    <label className="field">
      {label}
      <input type={type} value={value} onChange={onChange} />
    </label>
  );
}

export default InputField;
