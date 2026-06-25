export default function RenewableEstimatingWebsite() {
  const services = [
    {
      title: 'Cost Planning',
      description:
        'Accurate early-stage cost plans for renewable energy developments including solar farms, BESS, substations, and transmission infrastructure.',
    },
    {
      title: 'Detailed Estimation',
      description:
        'Comprehensive BOQ and tender-ready estimates covering civil, electrical, structural, and balance-of-plant scopes.',
    },
    {
      title: 'Tender Support',
      description:
        'Bid support, subcontractor comparison, value engineering, and risk-based pricing strategies for competitive tenders.',
    },
    {
      title: 'Project Controls',
      description:
        'Cash flow forecasting, procurement tracking, budget management, and commercial reporting for project delivery.',
    },
  ];

  const sectors = [
    'Solar Farms',
    'Battery Energy Storage Systems (BESS)',
    'Transmission Lines',
    'Substations',
    'Renewable Infrastructure',
    'Utility Civil Works',
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-slate-950"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                Renewable Energy Estimation Specialists
              </div>

              <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight lg:text-7xl">
                Cost Planning & Detailed Estimation for Renewable Projects
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Delivering accurate, reliable, and competitive cost estimates for solar,
                battery storage, transmission, and renewable infrastructure projects across Australia.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-emerald-500 px-6 py-4 text-base font-semibold text-slate-950 shadow-xl transition hover:scale-105 hover:bg-emerald-400">
                  Request a Quote
                </button>

                <button className="rounded-2xl border border-slate-700 bg-slate-900/50 px-6 py-4 text-base font-semibold transition hover:border-emerald-400 hover:text-emerald-300">
                  View Services
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-800 pt-8">
                <div>
                  <p className="text-3xl font-bold text-emerald-400">10+</p>
                  <p className="mt-2 text-sm text-slate-400">Years Industry Experience</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-emerald-400">$1B+</p>
                  <p className="mt-2 text-sm text-slate-400">Projects Estimated</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-emerald-400">100%</p>
                  <p className="mt-2 text-sm text-slate-400">Tailored Project Support</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Live Project Snapshot</p>
                    <h3 className="mt-1 text-2xl font-semibold">Utility Scale Solar Farm</h3>
                  </div>

                  <div className="rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-medium text-emerald-300">
                    Tender Stage
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    ['Civil Works', '$12.4M'],
                    ['Electrical Balance of Plant', '$28.7M'],
                    ['Substation & Grid Connection', '$16.2M'],
                    ['Battery Energy Storage', '$21.8M'],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                    >
                      <span className="text-slate-300">{label}</span>
                      <span className="font-semibold text-emerald-300">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 p-6 text-slate-950">
                  <p className="text-sm font-medium uppercase tracking-wide">
                    Accurate Pricing. Better Decisions.
                  </p>
                  <h4 className="mt-2 text-2xl font-bold">
                    Supporting Renewable Projects from Feasibility to Delivery
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Services
          </p>
          <h2 className="mt-4 text-4xl font-bold">Commercial & Estimating Solutions</h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            We provide professional estimating and cost planning services tailored for renewable energy and infrastructure projects.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-lg transition hover:-translate-y-1 hover:border-emerald-500/50"
            >
              <div className="mb-6 h-14 w-14 rounded-2xl bg-emerald-500/15"></div>
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-400">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Industry Sectors
              </p>
              <h2 className="mt-4 text-4xl font-bold">
                Supporting Australia’s Renewable Energy Transition
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-400">
                Our expertise spans utility-scale renewable developments, electrical infrastructure, and large-scale construction projects.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {sectors.map((sector) => (
                <div
                  key={sector}
                  className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6 text-center text-lg font-medium text-slate-200"
                >
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-10 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
                Why Choose Us
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Practical Estimating Backed by Real Project Experience
              </h2>

              <div className="mt-8 space-y-6 text-slate-300">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  End-to-end estimating support from concept through to IFC and construction delivery.
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  Strong understanding of renewable energy infrastructure, procurement, and construction methodologies.
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  Detailed pricing transparency to help clients manage budgets, risks, and tender competitiveness.
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-500/20 bg-slate-900/70 p-8 shadow-2xl">
              <h3 className="text-3xl font-bold">Request a Consultation</h3>
              <p className="mt-4 text-slate-400">
                Speak with us about your upcoming renewable energy or infrastructure project.
              </p>

              <form className="mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-emerald-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-emerald-400"
                />

                <textarea
                  rows="5"
                  placeholder="Tell us about your project"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-emerald-400"
                ></textarea>

                <button
                  type="button"
                  className="w-full rounded-2xl bg-emerald-500 px-6 py-4 text-lg font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-center text-slate-500 lg:flex-row lg:px-12 lg:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">Renewable Cost Planning</h3>
            <p className="mt-2 text-sm">
              Cost Planning • Detailed Estimation • Renewable Infrastructure
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <span>info@renewablecostplanning.com</span>
            <span>Sydney, Australia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
