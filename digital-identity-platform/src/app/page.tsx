import { ArchitectureFlow } from "@/components/architecture-flow";
import { DeliveryPath } from "@/components/delivery-path";
import { Hero } from "@/components/hero";
import { JourneyMap } from "@/components/journey-map";
import { MaturityMatrix } from "@/components/maturity-matrix";
import { SectionHeading } from "@/components/section-heading";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-100 via-white to-blue-100 text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-blue-200/50 via-transparent to-transparent blur-3xl" />
      <main className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 sm:px-10">
        <Hero />

        <section className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Layered Blueprint"
            title="A postal-inspired journey for trusted digital identity"
            description={
              <>
                Citizens act as senders, services as recipients, and the
                platform operates as the post office that safeguards every
                credential. Each layer below reinforces the chain with
                verifiable trust to keep deliveries tamper evident and
                policy-compliant.
              </>
            }
          />
          <ArchitectureFlow />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Delivery Path"
            title="From citizen handset to trusted data vault"
            description={
              <>
                Each hop hardens the envelope — combining biometrics, mutual
                TLS, verifiable credentials, and consent receipts so payloads
                reach relying parties in perfect order and with auditable proof.
              </>
            }
          />
          <DeliveryPath />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Citizen Journeys"
            title="Designing inclusive experiences across mobile, web, and kiosks"
            description={
              <>
                One Flutter codebase powers every surface, delivering
                consistent UI patterns while adapting to connectivity, device
                posture, and accessibility needs in real time.
              </>
            }
          />
          <JourneyMap />
        </section>

        <section className="flex flex-col gap-10 overflow-x-auto pb-6">
          <SectionHeading
            eyebrow="Capability Roadmap"
            title="Map assurance, security, and experience maturity"
            description={
              <>
                Plot the incremental steps that take your digital ID programme
                from a pilot rollout to a fully certified national platform with
                regulator-grade controls.
              </>
            }
          />
          <MaturityMatrix />
        </section>

        <footer className="flex flex-col items-center gap-4 rounded-3xl border border-blue-200 bg-blue-50/80 px-10 py-12 text-center shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            Ready to turn the blueprint into production reality?
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            Deploy this narrative to stakeholders, extend it with API specs, and
            wire it into your program backlog. Host on Vercel to keep docs,
            prototypes, and experiments aligned under one responsive experience.
          </p>
        </footer>
      </main>
    </div>
  );
}
