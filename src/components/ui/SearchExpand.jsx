import React, { useRef, useState } from 'react';

export function SearchExpand({ value, onChange, placeholder = 'Filter items...', label = 'Search' }) {
  const [expanded, setExpanded] = useState(Boolean(value));
  const inputRef = useRef(null);

  const handleOpen = () => {
    setExpanded(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onChange('');
      setExpanded(false);
    }
  };

  const handleBlur = () => {
    if (!value || value.trim() === '') {
      setExpanded(false);
    }
  };

  return (
    <div className={`search-expand ${expanded ? 'is-expanded' : ''}`}>
      <button
        type="button"
        className="search-expand-btn"
        aria-label={expanded ? 'Focus search input' : label}
        aria-expanded={expanded}
        onClick={handleOpen}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        placeholder={placeholder}
        aria-label={placeholder}
        className="search-expand-input"
        tabIndex={expanded ? 0 : -1}
      />
      {expanded && value && (
        <button
          type="button"
          className="search-expand-clear"
          aria-label="Clear search"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
