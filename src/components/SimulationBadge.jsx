import React from 'react';

export function SimulationBadge() {
  return (
    <div className="sim-badge-bar" role="region" aria-label="Simulation notice">
      <span className="sim-badge-pill">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L2 20H22L12 3Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M12 10V14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="17.5" r="1" fill="currentColor" />
        </svg>
        <span>SIMULATION — NO REAL DATA</span>
      </span>
      <span className="sim-badge-note">
        Fictional demo only. Does not file reports or contact authorities.
      </span>
    </div>
  );
}
