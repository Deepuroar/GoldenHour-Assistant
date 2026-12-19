import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AMOUNT_BANDS,
  CHANNEL_OPTIONS,
  DEVICE_OPTIONS,
  INCIDENT_TYPES,
  TIME_WINDOWS
} from '../../data/scenarios';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { maskSensitiveInput } from '../../utils/validators';
import { SummaryPanel } from '../SummaryPanel';
import { HoldToConfirmButton } from '../ui/HoldToConfirmButton';
import { ProgressButton } from '../ui/ProgressButton';

function lookup(list, id) {
  return list.find((i) => i.id === id)?.label || 'Not specified';
}

export function Step5Review({
  state,
  onNeedHelpChange,
  onGenerateSummary,
  onCopySuccess,
  onResetAll
}) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [maskNotice, setMaskNotice] = useState(false);

  const handleNeedHelpChange = (raw) => {
    const { masked, didMask } = maskSensitiveInput(raw);
    setMaskNotice(didMask);
    onNeedHelpChange(masked);
  };

  const handleGenerateComplete = () => {
    if (reducedMotion) {
      onGenerateSummary();
      return;
    }
    setSummaryLoading(true);
    onGenerateSummary();
    setTimeout(() => {
      setSummaryLoading(false);
    }, 600);
  };

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-eyebrow">Step 5 of 5</span>
        <h1>Review &amp; prepare your summary</h1>
        <p className="why-matters-box">
          <strong>Why this matters in the first hour:</strong> A clear, structured summary lets you
          explain the situation calmly to official support without forgetting key details.
        </p>
      </div>

      <div className="review-grid">
        <div className="review-item">
          <span className="review-label">Incident type</span>
          <span className="review-value">{lookup(INCIDENT_TYPES, state.incident.type)}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Timeline</span>
          <span className="review-value">{lookup(TIME_WINDOWS, state.incident.when)}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Amount band</span>
          <span className="review-value">{lookup(AMOUNT_BANDS, state.incident.amountBand)}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Channel &amp; device</span>
          <span className="review-value">
            {lookup(CHANNEL_OPTIONS, state.channels.appOrChannel)} ·{' '}
            {lookup(DEVICE_OPTIONS, state.channels.device)}
          </span>
        </div>
        <div className="review-item">
          <span className="review-label">Mock Reference ID</span>
          <span className="review-value">{state.evidence.referenceId || 'Not recorded'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Evidence &amp; actions</span>
          <span className="review-value">
            Screenshot: {state.evidence.hasScreenshot ? 'Yes' : 'No'} · Message/Email:{' '}
            {state.evidence.hasMessageOrEmail ? 'Yes' : 'No'} · {state.actionsTaken.length}{' '}
            action(s) tried
          </span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="need-help-with" className="form-label">
          What do you need help with?
        </label>
        <textarea
          id="need-help-with"
          rows={2}
          className="form-textarea"
          placeholder="Example: Checking official dispute steps and confirming my account is locked."
          value={state.needHelpWith}
          onChange={(e) => handleNeedHelpChange(e.target.value)}
        />
        {maskNotice && (
          <p className="mask-warning" role="status">
            Sensitive-looking digits were automatically masked.
          </p>
        )}
      </div>

      <div className="generate-action-row">
        <ProgressButton
          label={state.summaryGenerated ? 'Regenerate summary' : 'Generate summary'}
          onAction={handleGenerateComplete}
        />
      </div>

      {state.summaryGenerated && (
        <SummaryPanel
          state={state}
          loading={summaryLoading}
          onCopySuccess={onCopySuccess}
        />
      )}

      <div className="step5-bottom-bar">
        <div className="step5-nav-left">
          <button
            type="button"
            className="secondary-nav-btn"
            onClick={() => navigate('/wizard/step-4')}
          >
            ← Back
          </button>
          <Link to="/next-steps" className="text-link">
            View Safe Next Steps →
          </Link>
        </div>

        <HoldToConfirmButton
          label="Hold 2s to clear all saved data"
          onConfirm={onResetAll}
        />
      </div>
    </div>
  );
}
