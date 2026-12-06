// REUSABLE COMPONENT: Button
// One button used everywhere, so all buttons look the same.
// PROPS:
//   children - the text inside the button
//   onClick  - the function to run when the button is clicked
//   variant  - "primary" (filled) or "secondary" (outlined)
//   type     - "button" or "submit" (submit is used inside forms)
//   disabled - true makes the button unclickable
function Button({ children, onClick, variant = "primary", type = "button", disabled = false }) {
  return (
    <button
      type={type}
      className={"btn btn-" + variant}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
