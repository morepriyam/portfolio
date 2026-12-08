export type FlowStep = { label: string; note?: string; accent?: boolean };

export type FlowDiagram = { caption: string; steps: readonly FlowStep[] };

export const pulseFlow: FlowDiagram = {
  caption: "What happens to a video in Pulse, all on the phone until the upload.",
  steps: [
    { label: "Record", note: "Short clips that survive a phone call or an app exit" },
    { label: "Caption", note: "Whisper on the phone’s GPU, timed word by word" },
    { label: "Join", note: "One video from many clips, on the phone" },
    { label: "Upload", note: "TUS, picks up where it stopped after a signal drop", accent: true },
  ],
};

export const pulseVaultFlow: FlowDiagram = {
  caption: "PulseVault, the design in my thesis. Video never leaves servers the organization controls.",
  steps: [
    { label: "Phone", note: "Paired by QR code, with a scoped token in the keychain" },
    { label: "nginx edge", note: "The one door in from the internet" },
    { label: "PulseVault", note: "Fastify server that takes resumable uploads" },
    { label: "Storage", note: "On the organization’s servers, behind a zero-trust gateway", accent: true },
  ],
};

export const ehrFlow: FlowDiagram = {
  caption: "The pipeline behind the dashboard.",
  steps: [
    { label: "Synthea records" },
    { label: "SQL Server" },
    { label: "Star schema" },
    { label: "Reconciliation" },
    { label: "Metabase", accent: true },
  ],
};
