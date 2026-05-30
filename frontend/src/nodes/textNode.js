// textNode.js – Part 3: auto-resize textarea + dynamic {{variable}} handles

import { useState, useEffect, useRef, useCallback } from 'react';
import { Position } from 'reactflow';
import { BaseNode, NodeField } from './baseNode';

// Matches {{validJSIdentifier}} – letters, digits, $, _ ; must start with letter/$/_
const VAR_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

function extractVariables(text) {
  const vars = new Set();
  let match;
  VAR_REGEX.lastIndex = 0; // reset stateful regex
  while ((match = VAR_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return [...vars];
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(() => extractVariables(data?.text || '{{input}}'));
  const textareaRef = useRef(null);

  // Auto-resize: shrink to 'auto' first so scrollHeight reports truthfully
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    setVariables(extractVariables(val));
  };

  // Resize whenever text changes
  useEffect(() => {
    autoResize();
  }, [currText, autoResize]);

  // Initial resize on mount
  useEffect(() => {
    autoResize();
  }, [autoResize]);

  // Build handles: one per variable on the left, one static output on the right
  const handles = [
    ...variables.map((varName, i) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${varName}`,
      style: {
        top:
          variables.length === 1
            ? '50%'
            : `${((i + 1) / (variables.length + 1)) * 100}%`,
      },
      label: varName,
      labelSide: 'left',
    })),
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
      style: { top: '50%' },
      label: 'out',
      labelSide: 'right',
    },
  ];

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="T"
      accentColor="var(--cyan)"
      handles={handles}
      style={{ minWidth: 220, maxWidth: 380 }}
    >
      <NodeField label="Content">
        <textarea
          ref={textareaRef}
          className="node-textarea"
          value={currText}
          onChange={handleChange}
          placeholder="Type text or use {{variable}} syntax…"
          rows={3}
        />
      </NodeField>

      {/* Variable pills */}
      {variables.length > 0 && (
        <div className="variable-pills">
          {variables.map((v) => (
            <span key={v} className="variable-pill">
              {`{{${v}}}`}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
