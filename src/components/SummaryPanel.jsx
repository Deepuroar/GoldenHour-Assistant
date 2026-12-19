import React, { useMemo, useState } from 'react';
import { buildSummaryMarkdown, buildSummaryText } from '../utils/summaryTemplates';
import { MagneticButton } from './ui/MagneticButton';
import { PillTabs } from './ui/PillTabs';
import { Skeleton } from './ui/Skeleton';

const FORMAT_TABS = [
  { id: 'plain', label: 'Plain text' },
  { id: 'markdown', label: 'Markdown' }
];

export function SummaryPanel({ state, loading, onCopySuccess }) {
  const [format, setFormat] = useState('plain');

  const plainText = useMemo(() => buildSummaryText(state), [state]);
  const markdownText = useMemo(() => buildSummaryMarkdown(state), [state]);
  const activeContent = format === 'plain' ? plainText : markdownText;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(activeContent);
      } else {
        const area = document.createElement('textarea');
        area.value = activeContent;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      onCopySuccess(`Copied ${format === 'plain' ? 'plain-text' : 'Markdown'} summary to clipboard.`);
    } catch {
      onCopySuccess('Unable to copy automatically — please select and copy the text below.');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'goldenhour-summary-simulation.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCopySuccess('Downloaded goldenhour-summary-simulation.md');
  };

  return (
    <section className="summary-panel" aria-labelledby="summary-panel-heading">
      <div className="summary-panel-header">
        <div>
          <h3 id="summary-panel-heading">Your Copy-Ready Summary</h3>
          <p className="summary-panel-sub">
            Share these organised notes when you contact [Official helpline — see your bank/app support page].
          </p>
        </div>
        <PillTabs
          tabs={FORMAT_TABS}
          activeId={format}
          onChange={setFormat}
          ariaLabel="Summary format"
        />
      </div>

      {loading ? (
        <div className="summary-skeleton">
          <Skeleton lines={8} height={18} />
        </div>
      ) : (
        <>
          <pre className="summary-output" tabIndex={0} aria-label="Generated summary text">
            {activeContent}
          </pre>

          <div className="summary-actions">
            <MagneticButton onClick={handleCopy} variant="primary">
              Copy summary
            </MagneticButton>
            <MagneticButton onClick={handleDownload} variant="secondary">
              Download .md
            </MagneticButton>
          </div>
        </>
      )}
    </section>
  );
}
