const deliverySteps = [
  {
    name: "Citizen Device",
    focus: "Flutter SuperApp",
    detail:
      "Biometric unlock gates the encrypted credential wallet. Offline-first storage queues transactions when connectivity drops.",
    safeguards: [
      "Secure enclave attestation",
      "Time-boxed session keys",
      "On-device DID document cache",
    ],
  },
  {
    name: "Edge Ingress",
    focus: "API Gateway & Policy Engine",
    detail:
      "Traffic terminates over mutual TLS. Device posture and behavioural telemetry are evaluated before tokens are minted.",
    safeguards: [
      "FAPI-compliant mTLS",
      "Continuous risk scoring",
      "Dynamic MFA challenges",
    ],
  },
  {
    name: "Identity Exchange",
    focus: "Orchestration Mesh",
    detail:
      "Citizen consent governs data release. Verifiable credentials are minted, packaged, and routed toward target relying parties.",
    safeguards: [
      "Consent receipt ledger",
      "Selective disclosure",
      "Policy-as-code guardrails",
    ],
  },
  {
    name: "Service Integrations",
    focus: "Partner Service APIs",
    detail:
      "Services receive signed payloads with proof-of-possession. Audit hooks mirror every exchange into the compliance lake.",
    safeguards: [
      "Non-repudiation signatures",
      "Schema validation",
      "Event-driven anomaly alerts",
    ],
  },
  {
    name: "Trusted Vault",
    focus: "Secure Data Fabric",
    detail:
      "Core identity graph and audit trail are stored in hardened environments with ABAC and row-level encryption at rest.",
    safeguards: [
      "Hardware security modules",
      "Attribute-level tokenization",
      "Immutable audit appenders",
    ],
  },
];

export function DeliveryPath() {
  return (
    <ol className="relative space-y-10 border-l border-slate-200 pl-6">
      {deliverySteps.map((step, index) => (
        <li key={step.name} className="relative pl-4">
          <span className="absolute -left-[29px] top-1.5 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-4 ring-slate-100">
            <span className="text-lg font-semibold text-blue-600">
              {index + 1}
            </span>
          </span>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
                {step.focus}
              </span>
              <h3 className="text-xl font-semibold text-slate-900">
                {step.name}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {step.detail}
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-500 sm:grid-cols-3">
              {step.safeguards.map((safeguard) => (
                <li
                  key={safeguard}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-center"
                >
                  {safeguard}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
