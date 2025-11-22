const journeys = [
  {
    title: "Enroll & Verify",
    steps: [
      "Scan NFC passport chip for high-assurance credential seed",
      "AI-assisted liveness and fraud checks run locally in Flutter",
      "Proof package posted to Identity Exchange for registry linkage",
    ],
    outcome: "Citizen receives master DID with backup recovery kit.",
  },
  {
    title: "Request Service",
    steps: [
      "Citizen shares service-specific credential capsule",
      "Edge gateway evaluates risk and attaches policy decisions",
      "Consent ledger records purpose, scope, and expiry window",
    ],
    outcome: "Service consumes verified data without retaining raw PII.",
  },
  {
    title: "Respond & Audit",
    steps: [
      "Service responds with signed fulfillment receipt",
      "Event stream mirrors payloads into compliance data lake",
      "Citizen wallet receives postbox confirmation and status",
    ],
    outcome:
      "End-to-end non repudiation ensures accountability and transparency.",
  },
];

export function JourneyMap() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {journeys.map((journey) => (
        <div
          key={journey.title}
          className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="text-lg font-semibold text-slate-900">
            {journey.title}
          </h3>
          <ul className="space-y-3 text-sm text-slate-600">
            {journey.steps.map((step) => (
              <li key={step} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
            {journey.outcome}
          </p>
        </div>
      ))}
    </div>
  );
}
