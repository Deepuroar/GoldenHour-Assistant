import React, { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { Header } from './components/Header';
import { SafeNextSteps } from './components/SafeNextSteps';
import { ScenarioSelector } from './components/ScenarioSelector';
import { SimulationBadge } from './components/SimulationBadge';
import { Wizard } from './components/Wizard';
import { Step1Incident } from './components/steps/Step1Incident';
import { Step2Channels } from './components/steps/Step2Channels';
import { Step3Evidence } from './components/steps/Step3Evidence';
import { Step4Actions } from './components/steps/Step4Actions';
import { Step5Review } from './components/steps/Step5Review';
import { MagneticButton } from './components/ui/MagneticButton';
import { Toast } from './components/ui/Toast';
import { SCENARIOS } from './data/scenarios';
import { useReducedMotion } from './hooks/useReducedMotion';
import { clearState, INITIAL_STATE, loadState, saveState } from './utils/storage';

function mapScenarioToState(scenario, prevChecklist = {}, demoMode = false) {
  const refObj = scenario.evidence.find((e) => e.id === 'ref-id');
  const shotObj = scenario.evidence.find((e) => e.id === 'screenshot');
  const msgObj = scenario.evidence.find((e) => e.id === 'message-email');

  return {
    ...INITIAL_STATE,
    activeScenarioId: scenario.id,
    demoMode,
    incident: { ...scenario.incident },
    channels: { ...scenario.channels },
    evidence: {
      referenceId: refObj ? refObj.value : '',
      hasScreenshot: Boolean(shotObj?.present),
      hasMessageOrEmail: Boolean(msgObj?.present)
    },
    actionsTaken: [...scenario.actionsTaken],
    needHelpWith: scenario.needHelpWith,
    checklistChecked: prevChecklist,
    summaryGenerated: demoMode
  };
}

function LandingPage({ activeScenarioId, scenarioLoading, onStartDemo, onSelectScenario }) {
  return (
    <main className="page-container">
      <section className="card hero-card" aria-labelledby="hero-title">
        <div className="hero-badge-row">
          <span className="hero-pill">FIN04 · FinTech for Social Good</span>
          <span className="hero-pill hero-pill--sim">SIMULATION — NO REAL DATA</span>
        </div>

        <h1 id="hero-title" className="hero-title">
          Stay calm in the first hour. Prepare a clear summary for official channels.
        </h1>

        <p className="hero-lead">
          GoldenHour Assistant helps first-time digital payment users organise what happened,
          check time-boxed safety steps, and copy a clean report summary—all offline in your browser.
        </p>

        <div className="hero-cta-row">
          <MagneticButton onClick={onStartDemo} variant="primary">
            Start Demo →
          </MagneticButton>
          <span className="hero-cta-hint">
            Loads fictional demo data or lets you step through at your own pace.
          </span>
        </div>

        <div className="does-grid">
          <div className="does-box does-box--yes">
            <h2>What this assistant does</h2>
            <ul>
              <li>Guides you through 5 plain-language questions in the critical first hour</li>
              <li>Tracks a 0–1h, 1–4h, and 4–24h safety checklist</li>
              <li>Generates a copy-ready Plain Text &amp; Markdown summary</li>
              <li>Masks sensitive-looking digit runs automatically</li>
            </ul>
          </div>
          <div className="does-box does-box--no">
            <h2>What this assistant does NOT do</h2>
            <ul>
              <li>Does <strong>not</strong> file reports or contact banks/authorities</li>
              <li>Does <strong>not</strong> collect real OTPs, PINs, card numbers, or credentials</li>
              <li>Does <strong>not</strong> promise or guarantee fund recovery</li>
              <li>Does <strong>not</strong> send data to any server (localStorage only)</li>
            </ul>
          </div>
        </div>
      </section>

      <ScenarioSelector
        activeScenarioId={activeScenarioId}
        loading={scenarioLoading}
        onSelectScenario={onSelectScenario}
      />
    </main>
  );
}

export default function App() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const [state, setState] = useState(() => loadState());
  const [scenarioLoading, setScenarioLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
  }, []);

  useEffect(() => {
    if (!toast.visible) return undefined;
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.visible]);

  const applyScenarioWithDelay = useCallback(
    (scenarioId, { demoMode = false, navigateTo = null } = {}) => {
      const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
      const delay = reducedMotion ? 0 : 600;

      if (delay === 0) {
        setState((prev) => mapScenarioToState(scenario, prev.checklistChecked, demoMode));
        if (navigateTo) navigate(navigateTo);
        showToast(`Loaded fictional scenario ${scenario.code}.`);
        return;
      }

      setScenarioLoading(true);
      setTimeout(() => {
        setState((prev) => mapScenarioToState(scenario, prev.checklistChecked, demoMode));
        setScenarioLoading(false);
        if (navigateTo) navigate(navigateTo);
        showToast(`Loaded fictional scenario ${scenario.code}.`);
      }, delay);
    },
    [navigate, reducedMotion, showToast]
  );

  const handleSelectScenario = (scenarioId) => {
    applyScenarioWithDelay(scenarioId, {
      demoMode: state.demoMode,
      navigateTo: '/wizard/step-1'
    });
  };

  const handleStartDemo = () => {
    const targetId = state.activeScenarioId || 'S1';
    applyScenarioWithDelay(targetId, {
      demoMode: false,
      navigateTo: '/wizard/step-1'
    });
  };

  const handleToggleDemoMode = (nextDemo) => {
    if (nextDemo) {
      const targetId = state.activeScenarioId || 'S1';
      applyScenarioWithDelay(targetId, {
        demoMode: true,
        navigateTo: '/wizard/step-5'
      });
    } else {
      setState((prev) => ({ ...prev, demoMode: false }));
      showToast('Demo mode turned off. You can continue editing any step.');
    }
  };

  const handleResetAll = () => {
    clearState();
    setState(INITIAL_STATE);
    showToast('All local simulation data cleared.');
  };

  const handleToggleChecklist = (itemId) => {
    setState((prev) => ({
      ...prev,
      checklistChecked: {
        ...prev.checklistChecked,
        [itemId]: !prev.checklistChecked[itemId]
      }
    }));
  };

  return (
    <div className="app-shell">
      <SimulationBadge />
      <Header
        activeScenarioId={state.activeScenarioId}
        demoMode={state.demoMode}
        onToggleDemoMode={handleToggleDemoMode}
        onSelectScenario={handleSelectScenario}
        onResetAll={handleResetAll}
      />

      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              activeScenarioId={state.activeScenarioId}
              scenarioLoading={scenarioLoading}
              onStartDemo={handleStartDemo}
              onSelectScenario={handleSelectScenario}
            />
          }
        />

        <Route
          path="/wizard/step-1"
          element={
            <Wizard
              currentStep={1}
              state={state}
              scenarioLoading={scenarioLoading}
              onToggleChecklist={handleToggleChecklist}
            >
              <Step1Incident
                data={state.incident}
                onChange={(incident) => setState((prev) => ({ ...prev, incident }))}
              />
            </Wizard>
          }
        />

        <Route
          path="/wizard/step-2"
          element={
            <Wizard
              currentStep={2}
              state={state}
              scenarioLoading={scenarioLoading}
              onToggleChecklist={handleToggleChecklist}
            >
              <Step2Channels
                data={state.channels}
                onChange={(channels) => setState((prev) => ({ ...prev, channels }))}
              />
            </Wizard>
          }
        />

        <Route
          path="/wizard/step-3"
          element={
            <Wizard
              currentStep={3}
              state={state}
              scenarioLoading={scenarioLoading}
              onToggleChecklist={handleToggleChecklist}
            >
              <Step3Evidence
                data={state.evidence}
                onChange={(evidence) => setState((prev) => ({ ...prev, evidence }))}
              />
            </Wizard>
          }
        />

        <Route
          path="/wizard/step-4"
          element={
            <Wizard
              currentStep={4}
              state={state}
              scenarioLoading={scenarioLoading}
              onToggleChecklist={handleToggleChecklist}
            >
              <Step4Actions
                selectedActions={state.actionsTaken}
                onChange={(actionsTaken) => setState((prev) => ({ ...prev, actionsTaken }))}
              />
            </Wizard>
          }
        />

        <Route
          path="/wizard/step-5"
          element={
            <Wizard
              currentStep={5}
              state={state}
              scenarioLoading={scenarioLoading}
              onToggleChecklist={handleToggleChecklist}
            >
              <Step5Review
                state={state}
                onNeedHelpChange={(needHelpWith) =>
                  setState((prev) => ({ ...prev, needHelpWith }))
                }
                onGenerateSummary={() =>
                  setState((prev) => ({ ...prev, summaryGenerated: true }))
                }
                onCopySuccess={showToast}
                onResetAll={handleResetAll}
              />
            </Wizard>
          }
        />

        <Route
          path="/next-steps"
          element={<SafeNextSteps onResetAll={handleResetAll} />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
