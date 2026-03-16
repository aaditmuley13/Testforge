import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">Test<strong>Forge</strong></span>
        </div>
        <p className="header-tagline">AI-Powered QA Test Case Generator</p>
      </div>
    </header>
  );
}
