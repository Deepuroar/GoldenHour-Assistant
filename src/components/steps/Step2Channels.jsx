import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CHANNEL_OPTIONS, DEVICE_OPTIONS } from '../../data/scenarios';
import { maskSensitiveInput } from '../../utils/validators';
import { MagneticButton } from '../ui/MagneticButton';

export function Step2Channels({ data, onChange }) {
  const navigate = useNavigate();
  const [maskNotice, setMaskNotice] = useState(false);

  const handleNoteChange = (raw) => {
    const { masked, didMask } = maskSensitiveInput(raw);
    setMaskNotice(didMask);
    onChange({ ...data, channelNote: masked });
  };

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-eyebrow">Step 2 of 5</span>
        <h1>Where did it happen?</h1>
        <p className="why-matters-box">
          <strong>Why this matters in the first hour:</strong> Identifying the payment channel and
          device tells you which official app support page to check and whether your device itself
          needs a security check.
        </p>
      </div>

      <div className="form-group">
        <span className="form-label">App or channel involved (mock categories)</span>
        <div className="choice-grid">
          {CHANNEL_OPTIONS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`choice-card ${data.appOrChannel === ch.id ? 'is-selected' : ''}`}
              aria-pressed={data.appOrChannel === ch.id}
              onClick={() => onChange({ ...data, appOrChannel: ch.id })}
            >
              <span className="choice-radio" aria-hidden="true" />
              <span>{ch.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="device-select" className="form-label">
          Which device was used?
        </label>
        <select
          id="device-select"
          className="form-select"
          value={data.device}
          onChange={(e) => onChange({ ...data, device: e.target.value })}
        >
          <option value="">Select a device...</option>
          {DEVICE_OPTIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="channel-note" className="form-label">
          Channel details (optional — fictional/generic only)
        </label>
        <input
          id="channel-note"
          type="text"
          className="form-input"
          placeholder="Example: Occurred inside DemoPay mobile app"
          value={data.channelNote}
          onChange={(e) => handleNoteChange(e.target.value)}
        />
        {maskNotice && (
          <p className="mask-warning" role="status">
            Sensitive-looking digits were automatically masked.
          </p>
        )}
      </div>

      <div className="step-footer">
        <button
          type="button"
          className="secondary-nav-btn"
          onClick={() => navigate('/wizard/step-1')}
        >
          ← Back
        </button>
        <MagneticButton onClick={() => navigate('/wizard/step-3')} variant="primary">
          Next: Evidence available →
        </MagneticButton>
      </div>
    </div>
  );
}
