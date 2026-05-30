// draggableNode.js
// Renders a draggable chip in the toolbar.
// Serialises { nodeType } into the drag event for ui.js to consume on drop.

export const DraggableNode = ({ type, label, color = 'var(--accent)' }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="node-chip"
      draggable
      onDragStart={onDragStart}
      title={`Drag to add ${label} node`}
    >
      <span className="node-chip-dot" style={{ background: color }} />
      <span className="node-chip-label">{label}</span>
    </div>
  );
};
