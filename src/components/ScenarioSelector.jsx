import React from 'react';
import { SCENARIOS } from '../data/scenarios';
import { Skeleton } from './ui/Skeleton';

export function ScenarioSelector({ activeScenarioId, loading, onSelectScenario }) {
  return (
    <section className="scenario-section" aria-labelledby="scenario-heading">
      <div className="section-header">
        <h2 id="scenario-heading">Try a fictional scenario</h2>
        <p className="section-sub">
          Load a pre-filled demo case to explore the 5-step wizard without entering any personal information.
        </p>
      </div>

      {loading ? (
        <div className="scenario-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="scenario-card">
              <Skeleton lines={3} height={18} />
            </div>
          ))}
        </div>
      ) : (
        <div className="scenario-grid">
          {SCENARIOS.map((scenario) => {
            const isSelected = scenario.id === activeScenarioId;
            return (
              <button
                key={scenario.id}
                type="button"
                className={`scenario-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectScenario(scenario.id)}
                aria-pressed={isSelected}
              >
                <div className="scenario-card-top">
                  <span className="scenario-code">{scenario.code}</span>
                  {isSelected && <span className="scenario-active-tag">Loaded</span>}
                </div>
                <h3 className="scenario-title">{scenario.title}</h3>
                <p className="scenario-blurb">{scenario.blurb}</p>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
