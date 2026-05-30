// inputNode.js – uses BaseNode abstraction

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const handles = [
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-value`,
      style: { top: '50%' },
      label: 'out',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="→"
      accentColor="var(--green)"
      handles={handles}
    >
      <NodeField label="Name">
        <input
          className="node-input"
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </NodeField>
      <NodeField label="Type">
        <select
          className="node-select"
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
