// toolbar.js
// Top navigation bar containing draggable node chips.

import { DraggableNode } from './draggableNode';

const NODE_DEFS = [
  { type: 'customInput', label: 'Input',    color: 'var(--green)'          },
  { type: 'customOutput',label: 'Output',   color: 'var(--rose)'           },
  { type: 'llm',         label: 'LLM',      color: 'var(--accent-2)'       },
  { type: 'text',        label: 'Text',     color: 'var(--cyan)'           },
  { type: 'api',         label: 'API',      color: 'var(--amber)'          },
  { type: 'email',       label: 'Email',    color: 'var(--cyan)'           },
  { type: 'database',    label: 'Database', color: 'var(--orange)'         },
  { type: 'filter',      label: 'Filter',   color: 'var(--accent-2)'       },
  { type: 'delay',       label: 'Delay',    color: 'var(--text-secondary)' },
];

export const PipelineToolbar = () => (
  <div className="toolbar">
    <span className="toolbar-logo">VectorShift</span>
    <div className="toolbar-divider" />
    <div className="toolbar-nodes">
      {NODE_DEFS.map(({ type, label, color }) => (
        <DraggableNode key={type} type={type} label={label} color={color} />
      ))}
    </div>
  </div>
);
