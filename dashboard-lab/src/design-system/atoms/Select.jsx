export const Select = ({ label, id, children, className = '', ...props }) => (
  <label className={`ds-field ${className}`} htmlFor={id}>
    {label && <span className="ds-field__label">{label}</span>}
    <select id={id} className="ds-select" {...props}>
      {children}
    </select>
  </label>
);
