// llmNode.js – uses BaseNode abstraction

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-system`,
      style: { top: '38%' },
      label: 'system',
      labelSide: 'left',
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-prompt`,
      style: { top: '62%' },
      label: 'prompt',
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
      title="LLM"
      icon="✦"
      accentColor="var(--accent-2)"
      handles={handles}
    >
      <p className="node-description">
        Large language model. Connect a <strong>system</strong> prompt and
        a <strong>user prompt</strong> to generate a response.
      </p>
    </BaseNode>
  );
};
