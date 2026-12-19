import React, { useEffect, useMemo, useState } from 'react';
import { CHECKLIST_ITEMS, CHECKLIST_WINDOWS } from '../data/checklist';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PillTabs } from './ui/PillTabs';
import { SearchExpand } from './ui/SearchExpand';
import { Skeleton } from './ui/Skeleton';

export function GoldenHourChecklist({ checkedMap, onToggleItem }) {
  const reducedMotion = useReducedMotion();
  const [activeWindow, setActiveWindow] = useState('0-1h');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setLoading(false);
      return undefined;
    }
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHECKLIST_ITEMS.filter((item) => {
      if (q) {
        return (
          item.title.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q)
        );
      }
      return item.window === activeWindow;
    });
  }, [activeWindow, query]);

  return (
    <aside className="checklist-panel" aria-labelledby="checklist-heading">
      <div className="checklist-header">
        <div>
          <h2 id="checklist-heading" className="checklist-title">
            Golden-Hour Checklist
          </h2>
          <p className="checklist-subtitle">
            Time-boxed steps to check in the first 24 hours.
          </p>
        </div>
        <SearchExpand
          value={query}
          onChange={setQuery}
          placeholder="Filter checklist..."
          label="Filter checklist items"
        />
      </div>

      {!query.trim() && (
        <div className="checklist-tabs-wrap">
          <PillTabs
            tabs={CHECKLIST_WINDOWS}
            activeId={activeWindow}
            onChange={setActiveWindow}
            ariaLabel="Checklist time windows"
          />
        </div>
      )}

      {query.trim() && (
        <p className="checklist-filter-note">
          Showing matches across all time windows ({filteredItems.length})
        </p>
      )}

      {loading ? (
        <div className="checklist-skeleton">
          <Skeleton lines={4} height={22} />
        </div>
      ) : filteredItems.length === 0 ? (
        <p className="empty-state-text">
          No checklist items match "{query}". Clear the search to view all steps.
        </p>
      ) : (
        <ul className="checklist-list">
          {filteredItems.map((item) => {
            const checked = Boolean(checkedMap[item.id]);
            return (
              <li key={item.id} className={`checklist-item ${checked ? 'is-checked' : ''}`}>
                <label className="checklist-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleItem(item.id)}
                    className="checklist-checkbox"
                  />
                  <span className="checklist-content">
                    <span className="checklist-item-top">
                      <span className="checklist-item-title">{item.title}</span>
                      <span className={`priority-tag priority-${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>
                    </span>
                    <span className="checklist-item-detail">{item.detail}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
