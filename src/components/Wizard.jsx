import React from 'react';
import { GoldenHourChecklist } from './GoldenHourChecklist';
import { StepIndicator } from './StepIndicator';
import { Skeleton } from './ui/Skeleton';

export function Wizard({
  currentStep,
  state,
  scenarioLoading,
  onToggleChecklist,
  children
}) {
  return (
    <main className="wizard-layout">
      <div className="wizard-main-col">
        <StepIndicator currentStep={currentStep} />
        <section className="card wizard-step-card" aria-live="polite">
          {scenarioLoading ? (
            <div className="wizard-loading-wrap">
              <p className="loading-caption">Loading fictional scenario...</p>
              <Skeleton lines={6} height={22} />
            </div>
          ) : (
            children
          )}
        </section>
      </div>

      <div className="wizard-side-col">
        <GoldenHourChecklist
          checkedMap={state.checklistChecked}
          onToggleItem={onToggleChecklist}
        />
      </div>
    </main>
  );
}
