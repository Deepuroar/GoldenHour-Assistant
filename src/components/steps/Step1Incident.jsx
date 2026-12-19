import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AMOUNT_BANDS, INCIDENT_TYPES, TIME_WINDOWS } from '../../data/scenarios';
import { maskSensitiveInput } from '../../utils/validators';
import { MagneticButton } from '../ui/MagneticButton';

export function Step1Incident({ data, onChange }) {
  const navigate = useNavigate();
  const [maskNotice, setMaskNotice] = useState(false);
  const [voiceStubMsg, setVoiceStubMsg] = useState('');

  const handleNoteChange = (raw) => {
    const { masked, didMask } = maskSensitiveInput(raw);
    setMaskNotice(didMask);
    onChange({ ...data, summaryNote: masked });
  };

  const handleVoiceStub = () => {
    const sample = 'Demo voice note: noticed an unexpected payment alert a few minutes ago.';
    const nextNote = data.summaryNote ? `${data.summaryNote} ${sample}` : sample;
    onChange({ ...data, summaryNote: nextNote });
    setVoiceStubMsg('Voice input stub (offline simulation): sample note added.');
  };

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-eyebrow">Step 1 of 5</span>
        <h1>What happened?</h1>
        <p className="why-matters-box">
          <strong>Why this matters in the first hour:</strong> Knowing the incident type, rough
          timing, and amount band helps official support prioritise urgent locks or reversal checks.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="incident-type" className="form-label">
          Type of incident
        </label>
        <div className="choice-grid">
          {INCIDENT_TYPES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`choice-card ${data.type === item.id ? 'is-selected' : ''}`}
              aria-pressed={data.type === item.id}
              onClick={() => onChange({ ...data, type: item.id })}
            >
              <span className="choice-radio" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="incident-when" className="form-label">
            When did it happen?
          </label>
          <select
            id="incident-when"
            className="form-select"
            value={data.when}
            onChange={(e) => onChange({ ...data, when: e.target.value })}
          >
            <option value="">Select a time window...</option>
            {TIME_WINDOWS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="incident-amount" className="form-label">
            Rough amount band (no exact figures needed)
          </label>
          <select
            id="incident-amount"
            className="form-select"
            value={data.amountBand}
            onChange={(e) => onChange({ ...data, amountBand: e.target.value })}
          >
            <option value="">Select an amount band...</option>
            {AMOUNT_BANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <div className="label-with-action">
          <label htmlFor="incident-note" className="form-label">
            Brief note (optional — never enter PINs, OTPs, or card numbers)
          </label>
          <button
            type="button"
            className="voice-stub-btn"
            onClick={handleVoiceStub}
            aria-label="Voice input simulation stub"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="2" />
              <path
                d="M5 11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M12 18V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Voice note (stub)</span>
          </button>
        </div>
        <textarea
          id="incident-note"
          rows={3}
          className="form-textarea"
          placeholder="Example: Clicked a delivery link and noticed an alert..."
          value={data.summaryNote}
          onChange={(e) => handleNoteChange(e.target.value)}
        />
        {maskNotice && (
          <p className="mask-warning" role="status">
            Sensitive-looking digits (card/OTP/long numbers) were automatically masked.
          </p>
        )}
        {voiceStubMsg && (
          <p className="field-hint" role="status">
            {voiceStubMsg}
          </p>
        )}
      </div>

      <div className="step-footer">
        <button
          type="button"
          className="secondary-nav-btn"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
        <MagneticButton onClick={() => navigate('/wizard/step-2')} variant="primary">
          Next: Where it happened →
        </MagneticButton>
      </div>
    </div>
  );
}
