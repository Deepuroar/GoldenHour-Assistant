import React, { useEffect, useRef, useState } from 'react';

export function PillTabs({ tabs, activeId, onChange, ariaLabel }) {
  const listRef = useRef(null);
  const tabRefs = useRef({});
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, x: 0, ready: false });

  useEffect(() => {
    const activeEl = tabRefs.current[activeId];
    const listEl = listRef.current;
    if (!activeEl || !listEl) return;

    const updateIndicator = () => {
      const listRect = listEl.getBoundingClientRect();
      const tabRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        width: tabRect.width,
        x: tabRect.left - listRect.left,
        ready: true
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeId, tabs]);

  const handleKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      onChange(nextTab.id);
      const nextEl = tabRefs.current[nextTab.id];
      if (nextEl) nextEl.focus();
    }
  };

  return (
    <div
      ref={listRef}
      className="pill-tabs"
      role="tablist"
      aria-label={ariaLabel}
    >
      {indicatorStyle.ready && (
        <span
          className="pill-tabs-indicator"
          aria-hidden="true"
          style={{
            width: `${indicatorStyle.width}px`,
            transform: `translateX(${indicatorStyle.x}px)`
          }}
        />
      )}
      {tabs.map((tab, index) => {
        const selected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={`pill-tab-btn ${selected ? 'is-selected' : ''}`}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
