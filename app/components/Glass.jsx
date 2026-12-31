// A pane of glass. `sheen` is the light it catches: Light.jsx keeps it at the
// same spot on the screen while the pane scrolls past underneath.
export default function Glass({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`glass ${className}`} {...rest}>
      <canvas className="sheen" width={96} height={96} data-spot="sheen" aria-hidden="true" />
      {children}
    </Tag>
  )
}
