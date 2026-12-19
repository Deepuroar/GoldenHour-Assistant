import React from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  { num: 1, path: '/wizard/step-1', label: 'What happened' },
  { num: 2, path: '/wizard/step-2', label: 'Where' },
  { num: 3, path: '/wizard/step-3', label: 'Evidence' },
  { num: 4, path: '/wizard/step-4', label: 'Actions tried' },
  { num: 5, path: '/wizard/step-5', label: 'Review & summary' }
];

export function StepIndicator({ currentStep }) {
  const percent = Math.round((currentStep / STEPS.length) * 100);

  return (
    <div className="step-indicator" aria-label="Wizard progress">
      <div className="step-indicator-meta">
        <span className="step-indicator-count">
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="step-indicator-percent">{percent}% complete</span>
      </div>

      <div
        className="step-progress-track"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-label={`Step ${currentStep} of ${STEPS.length}`}
      >
        <div
          className="step-progress-fill"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="step-nav-list">
        {STEPS.map((step) => {
          const isCurrent = step.num === currentStep;
          const isDone = step.num < currentStep;
          return (
            <li key={step.num} className="step-nav-item">
              <Link
                to={step.path}
                className={`step-nav-link ${isCurrent ? 'is-current' : ''} ${
                  isDone ? 'is-done' : ''
                }`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="step-nav-num" aria-hidden="true">
                  {isDone ? '✓' : step.num}
                </span>
                <span className="step-nav-label">{step.label}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
