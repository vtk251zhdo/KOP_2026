export const Card = ({ children, as: Component = 'section', className = '', ...props }) => (
  <Component className={`ds-card ${className}`} {...props}>
    {children}
  </Component>
);
