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
    { label: "Phone", note: "Paired by QR code, with its access token in the keychain" },
    { label: "nginx edge", note: "Reverse proxy in front of the server" },
    { label: "PulseVault", note: "Fastify server that takes resumable uploads" },
    { label: "Storage", note: "On the organization’s servers. A zero-trust gateway guards PostgreSQL", accent: true },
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

export const pulseRowFlow: FlowDiagram = {
  caption: "Where a Pulse video goes.",
  steps: [
    { label: "Pulse app", note: "Records, captions and uploads over TUS" },
    { label: "nginx edge", note: "Proxy in front of the server" },
    { label: "PulseVault", note: "Takes uploads that resume. My thesis design", accent: true },
    { label: "Viewers", note: "HLS streams, OAuth tokens" },
  ],
};

export const uploadsFlow: FlowDiagram = {
  caption: "The path of one upload, and where each cause sat.",
  steps: [
    { label: "Phone", note: "TUS client sends the video in PATCH requests over HTTP/2" },
    { label: "nginx edge", note: "Cause two: a 64 KB HTTP/2 window, refilled once per round trip", accent: true },
    { label: "ModSecurity", note: "Cause one: read each whole body before passing it on", accent: true },
    { label: "Upload server", note: "Fastify with TUS, fast with nothing in front of it" },
  ],
};
