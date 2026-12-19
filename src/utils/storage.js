const STORAGE_KEY = 'goldenhour_assistant_sim_v1';

export const INITIAL_STATE = {
  activeScenarioId: null,
  demoMode: false,
  incident: {
    type: '',
    when: '',
    amountBand: '',
    summaryNote: ''
  },
  channels: {
    appOrChannel: '',
    device: '',
    channelNote: ''
  },
  evidence: {
    referenceId: '',
    hasScreenshot: false,
    hasMessageOrEmail: false
  },
  actionsTaken: [],
  needHelpWith: '',
  checklistChecked: {},
  summaryGenerated: false
};

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      incident: { ...INITIAL_STATE.incident, ...(parsed.incident || {}) },
      channels: { ...INITIAL_STATE.channels, ...(parsed.channels || {}) },
      evidence: { ...INITIAL_STATE.evidence, ...(parsed.evidence || {}) },
      actionsTaken: Array.isArray(parsed.actionsTaken) ? parsed.actionsTaken : [],
      checklistChecked: parsed.checklistChecked || {}
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors in simulation
  }
}

export function clearState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
