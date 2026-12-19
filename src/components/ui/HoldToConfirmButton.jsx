import React, { useEffect, useState } from 'react';
import { useHold } from '../../hooks/useHold';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HoldToConfirmButton({
  label = 'Hold 2s to clear all saved data',
  holdingLabel = 'Keep holding to confirm...',
  confirmedLabel = 'Cleared ✓',
  onConfirm,
  className = ''
}) {
  const reducedMotion = useReducedMotion();
  const [announcement, setAnnouncement] = useState('');

  const { isHolding, progress, completed, startHold, cancelHold, resetHold } = useHold({
    duration: 2000,
    onComplete: () => {
      setAnnouncement('All saved data cleared.');
      if (onConfirm) onConfirm();
    }
  });

  useEffect(() => {
    if (!completed) return undefined;
    const timer = setTimeout(() => {
      resetHold();
      setAnnouncement('');
    }, 2200);
    return () => clearTimeout(timer);
  }, [completed, resetHold]);

  const handleStart = () => {
    if (completed) return;
    setAnnouncement('Holding to confirm. Keep holding for 2 seconds.');
    startHold();
  };

  const handleCancel = () => {
    if (!isHolding) return;
    cancelHold();
    setAnnouncement('Hold cancelled. Data was not cleared.');
  };

  const handleKeyDown = (e) => {
    if (e.repeat) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleStart();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleCancel();
    }
  };

  const percent = Math.round(progress * 100);
  const currentText = completed
    ? confirmedLabel
    : isHolding
      ? reducedMotion
        ? `Confirming (${percent}%) — keep holding`
        : holdingLabel
      : label;

  return (
    <div className="hold-confirm-wrap">
      <button
        type="button"
        className={`hold-confirm-btn ${isHolding ? 'is-holding' : ''} ${
          completed ? 'is-confirmed' : ''
        } ${className}`}
        onPointerDown={handleStart}
        onPointerUp={handleCancel}
        onPointerLeave={handleCancel}
        onPointerCancel={handleCancel}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onBlur={handleCancel}
        aria-label={`${label}. Press and hold for 2 seconds to confirm.`}
      >
        {!reducedMotion && (
          <span
            className="hold-confirm-fill"
            aria-hidden="true"
            style={{ transform: `scaleX(${completed ? 1 : progress})` }}
          />
        )}
        <span className="hold-confirm-label">{currentText}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
