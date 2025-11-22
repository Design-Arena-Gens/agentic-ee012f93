const pillars = [
  {
    name: "Assurance",
    description:
      "Citizen onboarding confidence from document capture to liveness detection and registry cross-checks.",
    maturity: [
      {
        level: "Foundational",
        detail: "Remote KYC with assisted capture and NFC chip reads",
      },
      {
        level: "Advanced",
        detail: "Continuous identity proofing with anomaly detection",
      },
      {
        level: "Regulated",
        detail: "Accredited certification against eIDAS high & NIST IAL3",
      },
    ],
  },
  {
    name: "Security",
    description:
      "Controls that harden the data plane, mitigate fraud, and satisfy zero-trust mandates.",
    maturity: [
      {
        level: "Foundational",
        detail: "Policy-based access with centralized secrets management",
      },
      {
        level: "Advanced",
        detail: "Runtime segmentation with micro-perimeter enforcement",
      },
      {
        level: "Regulated",
        detail: "FIPS 140-3 HSM backed cryptographic operations",
      },
    ],
  },
  {
    name: "Experience",
    description:
      "Richer citizen journeys with progressive enhancement and inclusive design.",
    maturity: [
      {
        level: "Foundational",
        detail: "Unified Flutter component library with offline UX patterns",
      },
      {
        level: "Advanced",
        detail: "Contextual nudges and adaptive MFA orchestration",
      },
      {
        level: "Regulated",
        detail: "Accessibility AA+ compliance with kiosk specific flows",
      },
    ],
  },
];

export function MaturityMatrix() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
      <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm text-slate-600">
        <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
          <tr>
            <th className="px-6 py-4 text-slate-700">Pillar</th>
            <th className="px-6 py-4">Intent</th>
            <th className="px-6 py-4">Foundational</th>
            <th className="px-6 py-4">Advanced</th>
            <th className="px-6 py-4">Regulated</th>
          </tr>
        </thead>
        <tbody>
          {pillars.map((pillar) => (
            <tr
              key={pillar.name}
              className="border-t border-slate-100 transition hover:bg-blue-50/40"
            >
              <td className="px-6 py-6 align-top text-base font-semibold text-slate-900">
                {pillar.name}
              </td>
              <td className="px-6 py-6 align-top">{pillar.description}</td>
              {pillar.maturity.map((item) => (
                <td key={item.level} className="px-6 py-6 align-top">
                  <span className="block text-xs font-semibold uppercase text-blue-500">
                    {item.level}
                  </span>
                  <span className="mt-2 block text-slate-600">
                    {item.detail}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
