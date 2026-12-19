import React from 'react';

export function KnobToggle({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false
}) {
  return (
    <div className="knob-toggle-row">
      <div className="knob-toggle-text">
        <label htmlFor={id} className="knob-toggle-label">
          {label}
        </label>
        {description && <span className="knob-toggle-desc">{description}</span>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        disabled={disabled}
        className={`knob-toggle-btn ${checked ? 'is-on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="knob-toggle-track" aria-hidden="true">
          <span className="knob-toggle-thumb" />
        </span>
        <span className="sr-only">{checked ? 'On' : 'Off'}</span>
      </button>
    </div>
  );
}
