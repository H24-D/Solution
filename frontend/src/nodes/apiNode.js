// apiNode.js – API Request node

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

const METHOD_COLORS = {
  GET:    'var(--green)',
  POST:   'var(--amber)',
  PUT:    'var(--orange)',
  DELETE: 'var(--rose)',
  PATCH:  'var(--cyan)',
};

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-body`,
      style: { top: '35%' },
      label: 'body',
      labelSide: 'left',
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-headers`,
      style: { top: '65%' },
      label: 'headers',
      labelSide: 'left',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-response`,
      style: { top: '50%' },
      label: 'response',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon="⇅"
      accentColor="var(--amber)"
      handles={handles}
    >
      <NodeField label="Method">
        <select
          className="node-select"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{ color: METHOD_COLORS[method] || 'var(--text-primary)', fontWeight: 600 }}
        >
          {['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="URL">
        <input
          className="node-input"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/endpoint"
        />
      </NodeField>
    </BaseNode>
  );
};
