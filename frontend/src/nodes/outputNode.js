// outputNode.js – uses BaseNode abstraction

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-value`,
      style: { top: '50%' },
      label: 'in',
      labelSide: 'left',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="←"
      accentColor="var(--rose)"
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
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
