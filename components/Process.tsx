const steps = [
  {
    title: 'Discover & Define',
    desc: 'Workshops to map goals, constraints, and success metrics. We align on scope and impact.',
  },
  {
    title: 'Design & Plan',
    desc: 'Blueprints, architecture, and timelines. We select the right stack and integrations.',
  },
  {
    title: 'Build & Integrate',
    desc: 'Iterative development with weekly demos. Secure integrations with your tools and data.',
  },
  {
    title: 'Launch & Train',
    desc: 'Production rollout, staff enablement, and documentation. We measure and tune results.',
  },
  {
    title: 'Operate & Scale',
    desc: 'Monitoring, analytics, and continuous optimization to grow with your business.',
  },
];

export function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">How we ship fast, safely</h2>
        <p className="text-slate-300 mb-10 max-w-3xl">A practical, outcome?driven process with clear ownership and weekly visibility. No black boxes?just predictable progress.</p>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <div className="text-xs text-slate-400 mb-2">Step {i + 1}</div>
              <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-slate-300 text-sm">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
