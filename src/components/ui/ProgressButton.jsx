import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ProgressButton({
  label = 'Generate summary',
  loadingLabel = 'Preparing summary...',
  doneLabel = 'Done ✓',
  onAction,
  disabled = false,
  className = ''
}) {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // 'idle' | 'loading' | 'done'

  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const delay = reducedMotion ? 0 : 600;
    const timer = setTimeout(() => {
      setPhase('done');
      if (onAction) onAction();
    }, delay);
    return () => clearTimeout(timer);
  }, [phase, reducedMotion, onAction]);

  const handleClick = () => {
    if (phase === 'loading' || disabled) return;
    setPhase('loading');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || phase === 'loading'}
      aria-busy={phase === 'loading'}
      className={`progress-btn progress-btn--${phase} ${className}`}
    >
      {phase === 'loading' && (
        <span className="progress-btn-bar" aria-hidden="true" />
      )}
      <span className="progress-btn-text">
        {phase === 'idle' && label}
        {phase === 'loading' && (reducedMotion ? 'Preparing...' : loadingLabel)}
        {phase === 'done' && doneLabel}
      </span>
    </button>
  );
}
