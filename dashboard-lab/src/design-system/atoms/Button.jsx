export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={`ds-button ds-button--${variant} ds-button--${size} ${className}`}
    {...props}
  >
    {icon && <span className="ds-button__icon" aria-hidden="true">{icon}</span>}
    {children}
  </button>
);
