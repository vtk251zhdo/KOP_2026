export const Input = ({ label, id, className = '', ...props }) => (
  <label className={`ds-field ${className}`} htmlFor={id}>
    {label && <span className="ds-field__label">{label}</span>}
    <input id={id} className="ds-input" {...props} />
  </label>
);
