// submit.js – Part 4: sends the pipeline to the backend and displays a result modal.

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [modal, setModal]   = useState(null);   // null | { data } | { error }
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setModal({ data });
    } catch (err) {
      setModal({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => setModal(null);

  return (
    <>
      {/* ── Submit bar ───────────────────────────────────────── */}
      <div className="submit-bar">
        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <span className="submit-btn-inner">
              <span className="spinner" /> Submitting…
            </span>
          ) : (
            'Submit Pipeline'
          )}
        </button>
      </div>

      {/* ── Result modal ─────────────────────────────────────── */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            {modal.error ? (
              <>
                <div className="modal-icon modal-icon--error">✕</div>
                <h2 className="modal-title">Connection Error</h2>
                <p className="modal-error">{modal.error}</p>
                <p className="modal-hint">
                  Make sure the backend is running on{' '}
                  <code>http://localhost:8000</code>.
                </p>
              </>
            ) : (
              <>
                <div className="modal-icon modal-icon--success">✓</div>
                <h2 className="modal-title">Pipeline Analysis</h2>
                <div className="modal-stats">
                  <div className="modal-stat">
                    <span className="modal-stat-label">Nodes</span>
                    <span className="modal-stat-value">
                      {modal.data.num_nodes}
                    </span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Edges</span>
                    <span className="modal-stat-value">
                      {modal.data.num_edges}
                    </span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Valid DAG?</span>
                    <span
                      className={`modal-stat-value modal-dag-${modal.data.is_dag}`}
                    >
                      {modal.data.is_dag ? '✓ Yes' : '✗ No'}
                    </span>
                  </div>
                </div>
              </>
            )}
            <button className="modal-close" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
