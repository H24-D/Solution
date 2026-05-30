// filterNode.js – Conditional Filter node

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const FilterNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || '==');
  const [condition, setCondition] = useState(data?.condition || '');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-input`,
      style: { top: '50%' },
      label: 'input',
      labelSide: 'left',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-true`,
      style: { top: '35%' },
      label: 'true',
      labelSide: 'right',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-false`,
      style: { top: '65%' },
      label: 'false',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="⊟"
      accentColor="var(--accent-2)"
      handles={handles}
    >
      <NodeField label="Operator">
        <select
          className="node-select"
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        >
          {['==', '!=', '>', '<', '>=', '<=', 'contains', 'startsWith'].map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="Value">
        <input
          className="node-input"
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Compare value…"
        />
      </NodeField>
    </BaseNode>
  );
};
