import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { maskSensitiveInput } from '../../utils/validators';
import { KnobToggle } from '../ui/KnobToggle';
import { MagneticButton } from '../ui/MagneticButton';

export function Step3Evidence({ data, onChange }) {
  const navigate = useNavigate();
  const [maskNotice, setMaskNotice] = useState(false);

  const handleRefChange = (raw) => {
    const { masked, didMask } = maskSensitiveInput(raw);
    setMaskNotice(didMask);
    onChange({ ...data, referenceId: masked });
  };

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-eyebrow">Step 3 of 5</span>
        <h1>What do you already have?</h1>
        <p className="why-matters-box">
          <strong>Why this matters in the first hour:</strong> Having a mock reference ID, receipt
          screenshot, or alert message ready speeds up verification when you reach official support.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="mock-ref-id" className="form-label">
          Mock Reference ID (use fictional format like DEMO-REF-0001)
        </label>
        <input
          id="mock-ref-id"
          type="text"
          className="form-input"
          placeholder="e.g. DEMO-REF-0001"
          value={data.referenceId}
          onChange={(e) => handleRefChange(e.target.value)}
        />
        {maskNotice && (
          <p className="mask-warning" role="status">
            Long digit runs or sensitive patterns were automatically masked.
          </p>
        )}
      </div>

      <div className="toggles-stack">
        <KnobToggle
          id="evidence-screenshot"
          label="Do you have a screenshot of the receipt or alert?"
          description="Keep the original screenshot uncropped if possible."
          checked={data.hasScreenshot}
          onChange={(val) => onChange({ ...data, hasScreenshot: val })}
        />

        <KnobToggle
          id="evidence-message"
          label="Do you have the SMS, email, or call log?"
          description="Do not delete suspicious messages until official support reviews them."
          checked={data.hasMessageOrEmail}
          onChange={(val) => onChange({ ...data, hasMessageOrEmail: val })}
        />
      </div>

      <div className="step-footer">
        <button
          type="button"
          className="secondary-nav-btn"
          onClick={() => navigate('/wizard/step-2')}
        >
          ← Back
        </button>
        <MagneticButton onClick={() => navigate('/wizard/step-4')} variant="primary">
          Next: Actions tried →
        </MagneticButton>
      </div>
    </div>
  );
}
