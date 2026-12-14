export const Spinner = ({ label = 'Завантаження', size = 'md' }) => (
  <span className={`ds-spinner ds-spinner--${size}`} role="status" aria-label={label}>
    <span className="ds-spinner__ring" aria-hidden="true" />
  </span>
);
