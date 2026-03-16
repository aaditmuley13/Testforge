import React, { useState } from 'react';

const CATEGORY_COLORS = {
  'Positive': '#22c55e',
  'Negative': '#ef4444',
  'Edge Case': '#f59e0b',
  'Boundary': '#3b82f6',
};

const PRIORITY_COLORS = {
  'High': '#ef4444',
  'Medium': '#f59e0b',
  'Low': '#6b7280',
};

function TestCaseCard({ tc, index }) {
  const [expanded, setExpanded] = useState(index < 2);

  return (
    <div className={`tc-card ${expanded ? 'expanded' : ''}`}>
      <div className="tc-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="tc-meta">
          <span className="tc-id">{tc.id}</span>
          <span
            className="tc-badge"
            style={{ background: CATEGORY_COLORS[tc.category] + '20', color: CATEGORY_COLORS[tc.category], border: `1px solid ${CATEGORY_COLORS[tc.category]}40` }}
          >
            {tc.category}
          </span>
          <span
            className="tc-priority"
            style={{ color: PRIORITY_COLORS[tc.priority] }}
          >
            ● {tc.priority}
          </span>
        </div>
        <div className="tc-title-row">
          <h3 className="tc-title">{tc.title}</h3>
          <span className="tc-chevron">{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {expanded && (
        <div className="tc-body">
          <p className="tc-description">{tc.description}</p>

          {tc.preconditions && tc.preconditions.length > 0 && (
            <div className="tc-section">
              <span className="tc-section-label">Preconditions</span>
              <ul className="tc-list">
                {tc.preconditions.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}

          <div className="tc-section">
            <span className="tc-section-label">Test Steps</span>
            <ol className="tc-steps">
              {tc.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>

          <div className="tc-expected">
            <span className="tc-section-label">Expected Result</span>
            <p>{tc.expected_result}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryBar({ summary }) {
  const items = [
    { label: 'Total', value: summary.total, color: '#e2e8f0' },
    { label: 'Positive', value: summary.positive, color: '#22c55e' },
    { label: 'Negative', value: summary.negative, color: '#ef4444' },
    { label: 'Edge Cases', value: summary.edge_cases, color: '#f59e0b' },
    { label: 'Boundary', value: summary.boundary, color: '#3b82f6' },
  ];

  return (
    <div className="summary-bar">
      {items.map(({ label, value, color }) => (
        <div className="summary-chip" key={label}>
          <span className="summary-dot" style={{ background: color }} />
          <span className="summary-value">{value}</span>
          <span className="summary-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function TestCaseResults({ results, loading, error }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="results-panel empty-state">
        <div className="loading-state">
          <div className="forge-spinner">
            <div /><div /><div />
          </div>
          <p>Forging your test cases with AI...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-panel empty-state">
        <div className="error-state">
          <span className="error-icon">⚠</span>
          <h3>Generation Failed</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="results-panel empty-state">
        <div className="placeholder-state">
          <div className="placeholder-icon">📋</div>
          <h3>No test cases yet</h3>
          <p>Fill in the left panel and click <strong>Generate Test Cases</strong> to get started.</p>
          <div className="feature-hints">
            <span>✓ Positive & Negative cases</span>
            <span>✓ Edge & Boundary conditions</span>
            <span>✓ Detailed step-by-step flows</span>
          </div>
        </div>
      </div>
    );
  }

  const { test_cases = [], summary = {} } = results;
  const categories = ['All', 'Positive', 'Negative', 'Edge Case', 'Boundary'];

  const filtered = test_cases.filter(tc => {
    const matchCat = filter === 'All' || tc.category === filter;
    const matchSearch = !search || tc.title.toLowerCase().includes(search.toLowerCase()) || tc.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleExport = () => {
    const json = JSON.stringify(results, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'test_cases.json';
    a.click();
  };

  const handleCopy = () => {
    const text = test_cases.map(tc =>
      `${tc.id}: ${tc.title}\n[${tc.category}] [${tc.priority}]\n${tc.description}\n\nSteps:\n${tc.steps.join('\n')}\n\nExpected: ${tc.expected_result}`
    ).join('\n\n---\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="results-panel">
      <div className="results-header">
        <h2 className="results-title">Generated Test Cases</h2>
        <div className="results-actions">
          <button className="action-btn" onClick={handleCopy}>
            {copied ? '✓ Copied' : '⎘ Copy'}
          </button>
          <button className="action-btn primary" onClick={handleExport}>
            ↓ Export JSON
          </button>
        </div>
      </div>

      <SummaryBar summary={summary} />

      <div className="filter-row">
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          placeholder="Search test cases..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="tc-list-container">
        {filtered.length === 0 ? (
          <div className="no-results">No test cases match your filter.</div>
        ) : (
          filtered.map((tc, i) => <TestCaseCard key={tc.id} tc={tc} index={i} />)
        )}
      </div>
    </div>
  );
}
