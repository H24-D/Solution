// databaseNode.js – Database Query node

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const DatabaseNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'SELECT');
  const [table, setTable] = useState(data?.table || '');

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-query`,
      style: { top: '30%' },
      label: 'query',
      labelSide: 'left',
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-params`,
      style: { top: '70%' },
      label: 'params',
      labelSide: 'left',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-result`,
      style: { top: '35%' },
      label: 'result',
      labelSide: 'right',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-error`,
      style: { top: '65%' },
      label: 'error',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Database"
      icon="◫"
      accentColor="var(--orange)"
      handles={handles}
    >
      <NodeField label="Operation">
        <select
          className="node-select"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          {['SELECT', 'INSERT', 'UPDATE', 'DELETE'].map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      </NodeField>
      <NodeField label="Table">
        <input
          className="node-input"
          type="text"
          value={table}
          onChange={(e) => setTable(e.target.value)}
          placeholder="table_name"
        />
      </NodeField>
    </BaseNode>
  );
};
