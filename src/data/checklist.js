export const CHECKLIST_WINDOWS = [
  { id: '0-1h', label: '0–1h' },
  { id: '1-4h', label: '1–4h' },
  { id: '4-24h', label: '4–24h' }
];

export const CHECKLIST_ITEMS = [
  // 0–1h: Critical First Hour
  {
    id: 'gh-1',
    window: '0-1h',
    title: 'Stop further transfers or clicks immediately',
    detail: 'Close any suspicious page, hang up on unexpected callers, and do not share any codes.',
    priority: 'High'
  },
  {
    id: 'gh-2',
    window: '0-1h',
    title: 'Lock or pause the payment method in-app',
    detail: 'Use only the official app controls you normally open—never a link sent by someone else.',
    priority: 'High'
  },
  {
    id: 'gh-3',
    window: '0-1h',
    title: 'Note the transaction reference and time',
    detail: 'Copy the reference ID (e.g. DEMO-REF-0001) and approximate amount band into your summary.',
    priority: 'High'
  },
  {
    id: 'gh-4',
    window: '0-1h',
    title: 'Preserve screenshots of alerts and messages',
    detail: 'Capture the payment receipt, SMS/email alert, or caller log before anything expires.',
    priority: 'Medium'
  },
  {
    id: 'gh-5',
    window: '0-1h',
    title: 'Find your official support channel',
    detail: 'Use [Official helpline — see your bank/app support page] rather than numbers from search ads.',
    priority: 'High'
  },

  // 1–4h: Follow-through & Verification
  {
    id: 'gh-6',
    window: '1-4h',
    title: 'Share your prepared summary with official support',
    detail: 'Use the copy-ready summary from Step 5 when speaking to [Official helpline — see your bank/app support page].',
    priority: 'High'
  },
  {
    id: 'gh-7',
    window: '1-4h',
    title: 'Review recent account activity for other changes',
    detail: 'Check for unfamiliar beneficiaries, auto-pay mandates, or email/phone contact edits.',
    priority: 'Medium'
  },
  {
    id: 'gh-8',
    window: '1-4h',
    title: 'Check official cyber-reporting portal guidance',
    detail: 'Look up [Official national cybercrime portal — see local government directory] for formal reporting steps.',
    priority: 'Medium'
  },

  // 4–24h: Stabilization & Records
  {
    id: 'gh-9',
    window: '4-24h',
    title: 'Record any ticket or acknowledgement IDs',
    detail: 'Save the reference number given by [Official helpline — see your bank/app support page] for follow-up.',
    priority: 'Medium'
  },
  {
    id: 'gh-10',
    window: '4-24h',
    title: 'Review device security and app permissions',
    detail: 'Remove unknown remote-access apps and update your device lock screen and email password.',
    priority: 'Low'
  },
  {
    id: 'gh-11',
    window: '4-24h',
    title: 'Warn trusted contacts if your account was spoofed',
    detail: 'If someone impersonated you, let close contacts know not to respond to unusual payment requests.',
    priority: 'Low'
  }
];
