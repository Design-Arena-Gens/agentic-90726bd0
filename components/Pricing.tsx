const tiers = [
  {
    name: 'Launch',
    price: '$6k+',
    desc: 'Perfect for a focused pilot or site refresh.',
    features: ['Scoped feature or micro?automation', 'Basic integrations', '2 weeks, fixed price'],
  },
  {
    name: 'Scale',
    price: '$15k+',
    desc: 'Multi?workstream delivery with clear milestones.',
    features: ['Automations + site or dashboard', 'Advanced integrations', '4?8 weeks, fixed price'],
  },
  {
    name: 'Partner',
    price: 'Custom',
    desc: 'Ongoing roadmap with dedicated capacity.',
    features: ['Monthly retainer', 'SLA & on?call', 'Continuous optimization'],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Clear pricing, real outcomes</h2>
        <p className="text-slate-300 mb-10 max-w-3xl">Fixed?price engagements with transparent timelines. We scope to outcomes?no surprise overages.</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.name} className="card p-6 flex flex-col">
              <div className="text-slate-400 text-xs mb-2">{t.name}</div>
              <div className="text-3xl font-bold mb-2">{t.price}</div>
              <p className="text-slate-300 mb-4">{t.desc}</p>
              <ul className="space-y-2 text-sm text-slate-300 mb-6">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-nexia-primary"/> {f}</li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary mt-auto">Start a scoped project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
