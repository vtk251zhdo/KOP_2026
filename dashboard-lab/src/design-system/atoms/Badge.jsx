export const Badge = ({ children, tone = 'neutral', dot = false, className = '' }) => (
  <span className={`ds-badge ds-badge--${tone} ${className}`}>
    {dot && <span className="ds-badge__dot" aria-hidden="true" />}
    {children}
  </span>
);
