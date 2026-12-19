import React from 'react';

export function Toast({ message, visible }) {
  return (
    <div
      className={`toast-banner ${visible ? 'is-visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {visible && (
        <>
          <span className="toast-dot" aria-hidden="true" />
          <span>{message}</span>
        </>
      )}
    </div>
  );
}
