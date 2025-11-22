const architectureLayers = [
  {
    title: "Citizen Experience",
    subtitle: "Single Flutter codebase across mobile, web, and kiosk surfaces",
    items: [
      "Biometric login with secure enclave handoff",
      "Offline credential wallet with encrypted sync",
      "Adaptive MFA prompts for high-risk transactions",
    ],
  },
  {
    title: "Edge Access Gateway",
    subtitle: "API edge that normalizes traffic and enforces policy",
    items: [
      "Device posture checks and mutual TLS channel bootstrapping",
      "OAuth 2.1 authorization server issuing short-lived tokens",
      "Progressive risk scoring feeding into challenge workflows",
    ],
  },
  {
    title: "Identity Core",
    subtitle: "Verified profiles, credential graph, and consent orchestration",
    items: [
      "Master Person Index with golden record resolution",
      "Verifiable credentials service using W3C DID methods",
      "Consent receipt ledger for auditability and revocation",
    ],
  },
  {
    title: "Trusted Data Plane",
    subtitle: "Encrypted persistence and event-driven integrations",
    items: [
      "Immutable audit stream backed by append-only storage",
      "Attribute-based access controls (ABAC) enforced at query time",
      "Outbox pattern for notifying relying parties and regulators",
    ],
  },
];

export function ArchitectureFlow() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {architectureLayers.map((layer) => (
        <article
          key={layer.title}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-cyan-50 opacity-0 transition group-hover:opacity-100" />
          <header className="mb-4">
            <h3 className="text-xl font-semibold text-slate-900">
              {layer.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{layer.subtitle}</p>
          </header>
          <ul className="space-y-2 text-sm text-slate-600">
            {layer.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-lg border border-transparent p-2 transition group-hover:border-blue-200 group-hover:bg-blue-50/60"
              >
                <span className="mt-1 h-1.5 w-12 rounded-full bg-blue-400/70 group-hover:bg-blue-500" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
