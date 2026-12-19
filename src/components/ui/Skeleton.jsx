import React from 'react';

export function Skeleton({ lines = 3, height = 16, className = '' }) {
  return (
    <div className={`skeleton-group ${className}`} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="skeleton-bar"
          style={{
            height: `${height}px`,
            width: idx === lines - 1 && lines > 1 ? '68%' : '100%'
          }}
        />
      ))}
    </div>
  );
}
