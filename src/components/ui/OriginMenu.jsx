import React, { useEffect, useRef, useState } from 'react';

export function OriginMenu({ triggerLabel, items, activeId, onSelect }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutsideClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (triggerRef.current) triggerRef.current.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open && itemRefs.current[0]) {
      itemRefs.current[0].focus();
    }
  }, [open]);

  const handleMenuKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % items.length;
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + items.length) % items.length;
      itemRefs.current[prev]?.focus();
    }
  };

  return (
    <div className="origin-menu-wrap" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className="origin-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{triggerLabel}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={`origin-menu-chevron ${open ? 'is-open' : ''}`}
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        role="menu"
        className={`origin-menu-dropdown ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        {items.map((item, idx) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="menuitem"
              tabIndex={open ? 0 : -1}
              className={`origin-menu-item ${isActive ? 'is-active' : ''} ${
                item.danger ? 'is-danger' : ''
              }`}
              onClick={() => {
                onSelect(item.id);
                setOpen(false);
                triggerRef.current?.focus();
              }}
              onKeyDown={(e) => handleMenuKeyDown(e, idx)}
            >
              <span className="origin-menu-item-title">{item.label}</span>
              {item.sub && <span className="origin-menu-item-sub">{item.sub}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
