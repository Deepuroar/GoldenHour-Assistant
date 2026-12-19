export const INCIDENT_TYPES = [
  { id: 'wrong-transfer', label: 'Instant transfer to wrong or unintended recipient' },
  { id: 'phishing-link', label: 'Card or account charged after clicking a link' },
  { id: 'fake-support', label: 'Fake customer-care call requesting verification payment' },
  { id: 'unknown-debit', label: 'Unrecognised charge or debit alert' },
  { id: 'other', label: 'Other digital payment issue' }
];

export const TIME_WINDOWS = [
  { id: 'under-15m', label: 'Within the last 15 minutes' },
  { id: '15m-1h', label: '15 to 60 minutes ago' },
  { id: '1h-4h', label: '1 to 4 hours ago' },
  { id: '4h-24h', label: '4 to 24 hours ago' },
  { id: 'over-24h', label: 'More than 24 hours ago' }
];

export const AMOUNT_BANDS = [
  { id: 'band-1', label: 'Small (under 1,000 units)' },
  { id: 'band-2', label: 'Moderate (1,000 – 10,000 units)' },
  { id: 'band-3', label: 'Significant (10,000 – 50,000 units)' },
  { id: 'band-4', label: 'Large (over 50,000 units)' }
];

export const CHANNEL_OPTIONS = [
  { id: 'instant-pay-app', label: 'Fictional Instant-Pay App (e.g. DemoPay)' },
  { id: 'card-portal', label: 'Fictional Card / Web Checkout' },
  { id: 'voice-call', label: 'Phone Call / Voice Support Impersonation' },
  { id: 'sms-chat', label: 'SMS / Messaging Link' },
  { id: 'email', label: 'Email Notice' }
];

export const DEVICE_OPTIONS = [
  { id: 'personal-mobile', label: 'Personal Smartphone' },
  { id: 'shared-mobile', label: 'Shared / Family Phone' },
  { id: 'laptop-desktop', label: 'Laptop or Desktop Browser' },
  { id: 'other-device', label: 'Other Device' }
];

export const ACTION_OPTIONS = [
  { id: 'checked-app-history', label: 'Checked transaction history inside the official app' },
  { id: 'saved-screenshots', label: 'Took screenshots of the alert or receipt' },
  { id: 'contacted-official-support', label: 'Looked up the official helpline on the app support page' },
  { id: 'paused-card-in-app', label: 'Temporarily locked or paused the payment method in-app' },
  { id: 'blocked-caller-sender', label: 'Blocked the suspicious caller or message sender' },
  { id: 'changed-app-pin', label: 'Updated device lock or app access credentials' },
  { id: 'noted-timeline', label: 'Wrote down exact times and sequence of events' }
];

export const SCENARIOS = [
  {
    id: 'S1',
    code: 'S1',
    title: 'UPI-style transfer to wrong recipient',
    blurb: 'DemoUser A sent an instant transfer to an unintended handle while rushing a bill split.',
    whyThisMatters:
      'In the first hour, recording the exact demo reference ID and recipient handle helps official support teams trace whether a reversal request is possible.',
    incident: {
      type: 'wrong-transfer',
      when: '15m-1h',
      amountBand: 'band-2',
      summaryNote:
        'DemoUser A intended to pay a local vendor but selected a similarly named fictional handle.'
    },
    channels: {
      appOrChannel: 'instant-pay-app',
      device: 'personal-mobile',
      channelNote: 'Occurred inside DemoPay mobile app (fictional simulation).'
    },
    evidence: [
      { id: 'ref-id', label: 'Mock Reference ID', value: 'DEMO-REF-0001' },
      { id: 'screenshot', label: 'Screenshot of receipt', present: true },
      { id: 'message-email', label: 'Alert message or email', present: true }
    ],
    actionsTaken: ['checked-app-history', 'saved-screenshots', 'noted-timeline'],
    needHelpWith:
      'Clarifying the official dispute steps for an unintended instant transfer and checking whether a reversal notice can be logged.'
  },
  {
    id: 'S2',
    code: 'S2',
    title: 'Card charged after a phishing link',
    blurb: 'DemoUser B tapped a fictional parcel-delivery link and saw an unexpected card charge.',
    whyThisMatters:
      'Acting within the first hour lets you lock the card via official channels and preserve the sender details before messages are deleted.',
    incident: {
      type: 'phishing-link',
      when: 'under-15m',
      amountBand: 'band-3',
      summaryNote:
        'DemoUser B opened a delivery-fee link from an unknown SMS and noticed an unrecognised charge alert.'
    },
    channels: {
      appOrChannel: 'card-portal',
      device: 'personal-mobile',
      channelNote: 'Triggered via an SMS link opening a web checkout page (fictional simulation).'
    },
    evidence: [
      { id: 'ref-id', label: 'Mock Reference ID', value: 'DEMO-REF-0042' },
      { id: 'screenshot', label: 'Screenshot of receipt', present: true },
      { id: 'message-email', label: 'Alert message or email', present: true }
    ],
    actionsTaken: [
      'paused-card-in-app',
      'saved-screenshots',
      'blocked-caller-sender',
      'noted-timeline'
    ],
    needHelpWith:
      'Confirming card freeze status, reviewing unrecognised charge dispute steps, and preserving the phishing message details.'
  },
  {
    id: 'S3',
    code: 'S3',
    title: 'Fake customer-care call requesting a "verification" payment',
    blurb: 'DemoUser C received a call claiming to be support and asking for a small test transfer.',
    whyThisMatters:
      'Voice impersonation relies on urgency. Pausing immediately and documenting the caller details and mock reference helps official support advise next steps.',
    incident: {
      type: 'fake-support',
      when: '1h-4h',
      amountBand: 'band-2',
      summaryNote:
        'DemoUser C was told an account hold required a verification transfer; stopped mid-way and reviewed history.'
    },
    channels: {
      appOrChannel: 'voice-call',
      device: 'shared-mobile',
      channelNote: 'Caller claimed to represent fictional DemoPay support desk.'
    },
    evidence: [
      { id: 'ref-id', label: 'Mock Reference ID', value: 'DEMO-REF-0089' },
      { id: 'screenshot', label: 'Screenshot of receipt', present: false },
      { id: 'message-email', label: 'Alert message or email', present: true }
    ],
    actionsTaken: ['contacted-official-support', 'blocked-caller-sender', 'noted-timeline'],
    needHelpWith:
      'Checking official helpline guidance for impersonation calls and verifying that no further recurring mandates are active.'
  }
];
