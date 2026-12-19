import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ACTION_OPTIONS } from '../../data/scenarios';
import { MagneticButton } from '../ui/MagneticButton';

export function Step4Actions({ selectedActions, onChange }) {
  const navigate = useNavigate();

  const toggleAction = (id) => {
    if (selectedActions.includes(id)) {
      onChange(selectedActions.filter((item) => item !== id));
    } else {
      onChange([...selectedActions, id]);
    }
  };

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-eyebrow">Step 4 of 5</span>
        <h1>What have you already tried?</h1>
        <p className="why-matters-box">
          <strong>Why this matters in the first hour:</strong> Telling support what you have already
          locked, blocked, or saved prevents duplicate steps and helps them focus on what is left.
        </p>
      </div>

      <div className="checkbox-list" role="group" aria-label="Actions already taken">
        {ACTION_OPTIONS.map((action) => {
          const checked = selectedActions.includes(action.id);
          return (
            <label
              key={action.id}
              className={`checkbox-card ${checked ? 'is-checked' : ''}`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleAction(action.id)}
                className="checkbox-input"
              />
              <span className="checkbox-text">{action.label}</span>
            </label>
          );
        })}
      </div>

      <div className="step-footer">
        <button
          type="button"
          className="secondary-nav-btn"
          onClick={() => navigate('/wizard/step-3')}
        >
          ← Back
        </button>
        <MagneticButton onClick={() => navigate('/wizard/step-5')} variant="primary">
          Next: Review &amp; generate →
        </MagneticButton>
      </div>
    </div>
  );
}
