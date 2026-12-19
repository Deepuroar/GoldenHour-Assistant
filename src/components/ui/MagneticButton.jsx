import React from 'react';

export function MagneticButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  ariaLabel
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`magnetic-btn magnetic-btn--${variant} ${className}`}
    >
      <span className="magnetic-btn-label">{children}</span>
    </button>
  );
}
