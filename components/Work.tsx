const items = [
  {
    name: 'Retail Ops Automation',
    result: 'Saved 1,200+ hrs/yr; 18% lift in conversion',
  },
  {
    name: 'Healthcare Voice Agent',
    result: '30% fewer no?shows; 24/7 scheduling',
  },
  {
    name: 'B2B SaaS Redesign',
    result: '37% more trials; +22 Lighthouse score',
  },
];

export function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Recent outcomes</h2>
        <p className="text-slate-300 mb-10 max-w-3xl">We focus on measurable impact: time saved, cost reduced, and revenue increased.</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((w) => (
            <div key={w.name} className="card p-6">
              <div className="text-slate-400 text-xs mb-2">Case Study</div>
              <h3 className="text-lg font-semibold mb-2">{w.name}</h3>
              <p className="text-slate-300">{w.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
