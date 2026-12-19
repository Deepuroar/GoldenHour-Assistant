import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PREVENTION_TIPS } from '../data/preventionTips';
import { HoldToConfirmButton } from './ui/HoldToConfirmButton';
import { SearchExpand } from './ui/SearchExpand';

export function SafeNextSteps({ onResetAll }) {
  const [query, setQuery] = useState('');

  const filteredTips = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PREVENTION_TIPS;
    return PREVENTION_TIPS.filter(
      (tip) =>
        tip.title.toLowerCase().includes(q) ||
        tip.body.toLowerCase().includes(q) ||
        tip.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="page-container">
      <div className="card notice-banner" role="note">
        <div className="notice-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            <path d="M12 11V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="7.5" r="1" fill="currentColor" />
          </svg>
        </div>
        <div>
          <h1 className="page-title">Safe Next Steps & Prevention Guide</h1>
          <p className="notice-text">
            Reminder: <strong>GoldenHour Assistant does not file reports, contact banks or authorities, or promise recovery.</strong>{' '}
            Use your prepared summary when checking official channels: [Official helpline — see your bank/app support page].
          </p>
        </div>
      </div>

      <section className="card tips-section" aria-labelledby="tips-heading">
        <div className="tips-header">
          <div>
            <h2 id="tips-heading">Digital Payment Safety Habits</h2>
            <p className="section-sub">
              Practical habits to protect your account after an incident or near-miss.
            </p>
          </div>
          <SearchExpand
            value={query}
            onChange={setQuery}
            placeholder="Search prevention tips..."
            label="Search prevention tips"
          />
        </div>

        {filteredTips.length === 0 ? (
          <p className="empty-state-text">
            No prevention tips match "{query}".
          </p>
        ) : (
          <div className="tips-grid">
            {filteredTips.map((tip) => (
              <article key={tip.id} className="tip-card">
                <span className="tip-category">{tip.category}</span>
                <h3 className="tip-title">{tip.title}</h3>
                <p className="tip-body">{tip.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="card danger-zone-card" aria-labelledby="clear-data-heading">
        <div>
          <h2 id="clear-data-heading">Clear Local Simulation Data</h2>
          <p className="section-sub">
            All notes are stored only in this browser&apos;s localStorage. Hold the button for 2 seconds to erase everything and start fresh.
          </p>
        </div>
        <div className="danger-zone-actions">
          <HoldToConfirmButton
            label="Hold 2s to clear all saved data"
            onConfirm={onResetAll}
          />
          <Link to="/wizard/step-1" className="text-link">
            Return to Wizard
          </Link>
        </div>
      </section>
    </main>
  );
}
