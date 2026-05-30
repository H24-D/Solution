// delayNode.js – Time Delay node

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const DelayNode = ({ id, data }) => {
  const [duration, setDuration] = useState(data?.duration || 1000);
  const [unit, setUnit] = useState(data?.unit || 'ms');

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
      id: `${id}-output`,
      style: { top: '50%' },
      label: 'output',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Delay"
      icon="◷"
      accentColor="var(--text-secondary)"
      handles={handles}
    >
      <NodeField label="Duration">
        <input
          className="node-input"
          type="number"
          min={0}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
        />
      </NodeField>
      <NodeField label="Unit">
        <select
          className="node-select"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="ms">Milliseconds</option>
          <option value="s">Seconds</option>
          <option value="m">Minutes</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
