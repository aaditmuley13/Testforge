import React, { useState } from 'react';
import InputPanel from './components/InputPanel';
import TestCaseResults from './components/TestCaseResults';
import Header from './components/Header';
import './App.css';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeMode, setActiveMode] = useState('description');

  const handleGenerate = async (payload) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const endpoint = activeMode === 'description'
        ? '/api/generate/description'
        : '/api/generate/code';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Something went wrong');
      }

      const data = await response.json();
      setResults(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-layout">
        <div className="left-panel">
          <InputPanel
            activeMode={activeMode}
            setActiveMode={setActiveMode}
            onGenerate={handleGenerate}
            loading={loading}
          />
        </div>
        <div className="right-panel">
          <TestCaseResults
            results={results}
            loading={loading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
