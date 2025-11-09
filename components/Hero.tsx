export function Hero() {
  return (
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            AI that grows your business ?
            <span className="block gradient-text">from strategy to deployment.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Nexia designs and ships custom AI automations, optional machine learning models, high-converting websites, AI callers & messaging, dashboards, and full social + market management. Tailored to your needs. Done right.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">Get a Proposal</a>
            <a href="#services" className="btn-secondary">Explore Services</a>
          </div>
          <div className="flex items-center gap-6 pt-4 text-sm text-slate-400">
            <div>Avg. 6?10x ROI</div>
            <div>4?8 week delivery</div>
            <div>Enterprise-ready</div>
          </div>
        </div>
        <div className="card p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
              <div className="text-slate-400 text-xs">Automation</div>
              <div className="text-xl font-semibold">Leads ? CRM ? Outreach</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
              <div className="text-slate-400 text-xs">Call AI</div>
              <div className="text-xl font-semibold">24/7 Scheduling Agent</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
              <div className="text-slate-400 text-xs">Dashboard</div>
              <div className="text-xl font-semibold">Ops KPIs in Real?time</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
              <div className="text-slate-400 text-xs">Web</div>
              <div className="text-xl font-semibold">High?converting Redesign</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
