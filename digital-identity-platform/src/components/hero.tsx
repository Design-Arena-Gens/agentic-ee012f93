export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-10 py-16 shadow-xl">
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-cyan-200/50 blur-3xl" />
      <div className="relative flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            National Digital Identity Platform
          </span>
          <h1 className="text-pretty text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Seamless citizen access with verifiable trust from mobile tap to
            secure ledger.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
            A postal-system inspired architecture that ensures every credential
            request is packaged, sealed, and delivered with cryptographic
            certainty. Built for nationwide scale, designed for inclusive
            citizen journeys, and ready for Vercel-backed deployments.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              1
            </span>
            <div>
              <p className="font-semibold text-slate-700">
                Flutter citizen super-app
              </p>
              <p>Offline wallet, biometrics, and assisted capture patterns.</p>
            </div>
          </div>
          <div className="hidden h-12 w-px bg-slate-200 sm:block" />
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              2
            </span>
            <div>
              <p className="font-semibold text-slate-700">
                Zero-trust orchestration
              </p>
              <p>Policy engine, consent ledger, and verifiable credentials.</p>
            </div>
          </div>
          <div className="hidden h-12 w-px bg-slate-200 sm:block" />
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              3
            </span>
            <div>
              <p className="font-semibold text-slate-700">
                Hardened data fabric
              </p>
              <p>Encrypted graph storage, immutable audit, and regulator APIs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
