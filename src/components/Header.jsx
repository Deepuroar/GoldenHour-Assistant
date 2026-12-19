import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SCENARIOS } from '../data/scenarios';
import { KnobToggle } from './ui/KnobToggle';
import { OriginMenu } from './ui/OriginMenu';

export function Header({
  activeScenarioId,
  demoMode,
  onToggleDemoMode,
  onSelectScenario,
  onResetAll
}) {
  const location = useLocation();

  const menuItems = [
    ...SCENARIOS.map((s) => ({
      id: s.id,
      label: `${s.code}: ${s.title}`,
      sub: 'Load fictional scenario'
    })),
    {
      id: 'RESET',
      label: 'Reset all fields',
      sub: 'Clear local simulation state',
      danger: true
    }
  ];

  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId);
  const triggerLabel = activeScenario
    ? `Scenario: ${activeScenario.code}`
    : 'Load Scenario';

  const handleMenuSelect = (id) => {
    if (id === 'RESET') {
      onResetAll();
    } else {
      onSelectScenario(id);
    }
  };

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="brand-link" aria-label="GoldenHour Assistant Home">
          <span className="brand-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.2" />
              <path
                d="M12 7V12.5L15.5 14.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            <strong>GoldenHour</strong> Assistant
          </span>
        </Link>

        <nav className="header-nav" aria-label="Primary navigation">
          <Link
            to="/"
            className={`nav-pill ${location.pathname === '/' ? 'is-active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/wizard/step-1"
            className={`nav-pill ${location.pathname.startsWith('/wizard') ? 'is-active' : ''}`}
          >
            Wizard
          </Link>
          <Link
            to="/next-steps"
            className={`nav-pill ${location.pathname === '/next-steps' ? 'is-active' : ''}`}
          >
            Safe Next Steps
          </Link>
        </nav>

        <div className="header-controls">
          <OriginMenu
            triggerLabel={triggerLabel}
            items={menuItems}
            activeId={activeScenarioId}
            onSelect={handleMenuSelect}
          />
          <div className="header-demo-toggle">
            <KnobToggle
              id="header-demo-mode"
              label="Demo mode"
              checked={demoMode}
              onChange={onToggleDemoMode}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
