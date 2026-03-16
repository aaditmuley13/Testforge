import React, { useState } from 'react';

export default function InputPanel({ activeMode, setActiveMode, onGenerate, loading }) {
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [context, setContext] = useState('');

  const handleSubmit = () => {
    if (activeMode === 'description') {
      if (!description.trim()) return;
      onGenerate({ description });
    } else {
      if (!code.trim()) return;
      onGenerate({ code, context });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  return (
    <div className="input-panel">
      <div className="mode-tabs">
        <button
          className={`tab-btn ${activeMode === 'description' ? 'active' : ''}`}
          onClick={() => setActiveMode('description')}
        >
          <span className="tab-icon">✏️</span> Natural Language
        </button>
        <button
          className={`tab-btn ${activeMode === 'code' ? 'active' : ''}`}
          onClick={() => setActiveMode('code')}
        >
          <span className="tab-icon">{'</>'}</span> Python Code
        </button>
      </div>

      <div className="input-body">
        {activeMode === 'description' ? (
          <div className="field-group">
            <label className="field-label">
              Describe your feature or functionality
            </label>
            <textarea
              className="textarea main-textarea"
              placeholder="e.g. A user registration form that accepts name, email, and password. Email must be unique and password must be at least 8 characters with one special character..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={12}
            />
            <span className="field-hint">Tip: Be specific about rules, validations, and edge cases for better test coverage</span>
          </div>
        ) : (
          <>
            <div className="field-group">
              <label className="field-label">Paste your Python function or module</label>
              <textarea
                className="textarea code-textarea"
                placeholder={`def calculate_discount(price, discount_pct):\n    if discount_pct < 0 or discount_pct > 100:\n        raise ValueError("Invalid discount")\n    return price * (1 - discount_pct / 100)`}
                value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={10}
                spellCheck={false}
              />
            </div>
            <div className="field-group">
              <label className="field-label">
                Additional context <span className="optional">(optional)</span>
              </label>
              <textarea
                className="textarea"
                placeholder="Any extra context: business rules, assumptions, dependencies, or specific scenarios to test..."
                value={context}
                onChange={e => setContext(e.target.value)}
                rows={4}
              />
            </div>
          </>
        )}

        <button
          className={`generate-btn ${loading ? 'loading' : ''}`}
          onClick={handleSubmit}
          disabled={loading || (activeMode === 'description' ? !description.trim() : !code.trim())}
        >
          {loading ? (
            <>
              <span className="spinner" />
              Generating Test Cases...
            </>
          ) : (
            <>
              <span>⚡</span> Generate Test Cases
            </>
          )}
        </button>
        <p className="shortcut-hint">Ctrl+Enter to generate</p>
      </div>
    </div>
  );
}
