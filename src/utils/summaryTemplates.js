import {
  ACTION_OPTIONS,
  AMOUNT_BANDS,
  CHANNEL_OPTIONS,
  DEVICE_OPTIONS,
  INCIDENT_TYPES,
  TIME_WINDOWS
} from '../data/scenarios';
import { maskSensitiveInput } from './validators';

function findLabel(list, id, fallback = 'Not specified') {
  const found = list.find((item) => item.id === id);
  return found ? found.label : fallback;
}

function resolveFields(state) {
  const incidentType = findLabel(INCIDENT_TYPES, state.incident?.type);
  const when = findLabel(TIME_WINDOWS, state.incident?.when);
  const amountBand = findLabel(AMOUNT_BANDS, state.incident?.amountBand);
  const summaryNote = maskSensitiveInput(state.incident?.summaryNote || '').masked || 'None added';

  const channel = findLabel(CHANNEL_OPTIONS, state.channels?.appOrChannel);
  const device = findLabel(DEVICE_OPTIONS, state.channels?.device);
  const channelNote = maskSensitiveInput(state.channels?.channelNote || '').masked || 'None added';

  const refId = maskSensitiveInput(state.evidence?.referenceId || '').masked || 'Not recorded';
  const hasScreenshot = state.evidence?.hasScreenshot ? 'Yes' : 'No';
  const hasMessageOrEmail = state.evidence?.hasMessageOrEmail ? 'Yes' : 'No';

  const actions = (state.actionsTaken || []).map((id) => findLabel(ACTION_OPTIONS, id, id));
  const needHelpWith =
    maskSensitiveInput(state.needHelpWith || '').masked ||
    'Guidance on official dispute and account protection steps.';

  return {
    incidentType,
    when,
    amountBand,
    summaryNote,
    channel,
    device,
    channelNote,
    refId,
    hasScreenshot,
    hasMessageOrEmail,
    actions,
    needHelpWith
  };
}

export function buildSummaryText(state) {
  const f = resolveFields(state);
  const actionsBlock =
    f.actions.length > 0 ? f.actions.map((a) => `  - ${a}`).join('\n') : '  - None recorded yet';

  return [
    '=== GOLDENHOUR ASSISTANT — PREPARED SUMMARY (SIMULATION — NO REAL DATA) ===',
    'Note: This summary was prepared locally to help you speak with official support.',
    'This tool does not file reports or contact authorities.',
    '',
    '1. INCIDENT TYPE',
    `   Type: ${f.incidentType}`,
    `   Approximate amount band: ${f.amountBand}`,
    `   Notes: ${f.summaryNote}`,
    '',
    '2. TIMELINE',
    `   When it occurred: ${f.when}`,
    '',
    '3. CHANNELS INVOLVED',
    `   App / Channel: ${f.channel}`,
    `   Device used: ${f.device}`,
    `   Channel details: ${f.channelNote}`,
    '',
    '4. EVIDENCE AVAILABLE',
    `   Reference ID: ${f.refId}`,
    `   Screenshot saved: ${f.hasScreenshot}`,
    `   Alert message or email saved: ${f.hasMessageOrEmail}`,
    '',
    '5. ACTIONS TAKEN',
    actionsBlock,
    '',
    '6. WHAT YOU NEED HELP WITH',
    `   ${f.needHelpWith}`,
    '',
    'OFFICIAL CHANNELS TO CHECK:',
    '   - [Official helpline — see your bank/app support page]',
    '   - [Official national cybercrime portal — see local government directory]'
  ].join('\n');
}

export function buildSummaryMarkdown(state) {
  const f = resolveFields(state);
  const actionsBlock =
    f.actions.length > 0 ? f.actions.map((a) => `- ${a}`).join('\n') : '- None recorded yet';

  return [
    '# GoldenHour Assistant — Prepared Summary',
    '',
    '> **SIMULATION — NO REAL DATA.** Prepared locally for reference. This tool does not file reports or contact authorities.',
    '',
    '## Incident type',
    `- **Type:** ${f.incidentType}`,
    `- **Approximate amount band:** ${f.amountBand}`,
    `- **Notes:** ${f.summaryNote}`,
    '',
    '## Timeline',
    `- **When it occurred:** ${f.when}`,
    '',
    '## Channels involved',
    `- **App / Channel:** ${f.channel}`,
    `- **Device used:** ${f.device}`,
    `- **Channel details:** ${f.channelNote}`,
    '',
    '## Evidence available',
    `- **Reference ID:** \`${f.refId}\``,
    `- **Screenshot saved:** ${f.hasScreenshot}`,
    `- **Alert message or email saved:** ${f.hasMessageOrEmail}`,
    '',
    '## Actions taken',
    actionsBlock,
    '',
    '## What you need help with',
    f.needHelpWith,
    '',
    '## Official channels to check',
    '- [Official helpline — see your bank/app support page]',
    '- [Official national cybercrime portal — see local government directory]'
  ].join('\n');
}
