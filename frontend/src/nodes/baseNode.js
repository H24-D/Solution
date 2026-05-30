// baseNode.js
// Reusable base component that ALL nodes are built from.
//
// Props:
//   id          – React Flow node id (unused directly but accepted for forward-compat)
//   title       – Header label
//   icon        – Emoji or short string icon shown in the header
//   accentColor – CSS color string for the right-side accent bar in the header
//   handles     – Array of handle descriptors:
//                 { type, position, id, style?, label?, labelSide? }
//   children    – Node body content (NodeField elements, descriptions, etc.)
//   style       – Extra inline styles applied to the outer wrapper (e.g. minWidth)
//
// Handle labels are rendered as absolutely-positioned <span> elements.
// labelSide: 'left'  → label appears to the right of a left-side handle
// labelSide: 'right' → label appears to the left of a right-side handle

import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  id,
  title,
  icon = '◈',
  accentColor = 'var(--accent)',
  handles = [],
  children,
  style = {},
}) => {
  return (
    <div className="base-node" style={style}>
      {/* ── Handles + their labels ─────────────────────────── */}
      {handles.map((h) => {
        const isRight = h.position === Position.Right;
        const side = h.labelSide || (isRight ? 'right' : 'left');

        return (
          <div key={h.id} style={{ position: 'absolute', top: h.style?.top ?? '50%', left: 0, right: 0 }}>
            <Handle
              type={h.type}
              position={h.position}
              id={h.id}
              style={{ top: 0, ...h.style, position: 'absolute' }}
            />
            {h.label && (
              <span className={`handle-label ${side}`}>
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* ── Header ──────────────────────────────────────────── */}
      <div className="node-header">
        <span className="node-header-icon">{icon}</span>
        <span className="node-header-title">{title}</span>
        <span
          className="node-header-accent"
          style={{ background: accentColor }}
        />
      </div>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="node-body">{children}</div>
    </div>
  );
};

// ── NodeField ──────────────────────────────────────────────────
// Wraps a label + any input element into a consistent field layout
export const NodeField = ({ label, children }) => (
  <div className="node-field">
    {label && <span className="node-label">{label}</span>}
    {children}
  </div>
);
