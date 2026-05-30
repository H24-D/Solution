// emailNode.js – Send Email node

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

export const EmailNode = ({ id, data }) => {
  const [to, setTo] = useState(data?.to || '');
  const [subject, setSubject] = useState(data?.subject || '');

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
      id: `${id}-trigger`,
      style: { top: '65%' },
      label: 'trigger',
      labelSide: 'left',
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-sent`,
      style: { top: '50%' },
      label: 'sent',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Send Email"
      icon="✉"
      accentColor="var(--cyan)"
      handles={handles}
    >
      <NodeField label="To">
        <input
          className="node-input"
          type="text"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="recipient@example.com"
        />
      </NodeField>
      <NodeField label="Subject">
        <input
          className="node-input"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Email subject…"
        />
      </NodeField>
    </BaseNode>
  );
};
