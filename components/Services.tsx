const services = [
  {
    title: 'AI Automations',
    desc: 'CRM workflows, lead routing, email/SMS sequences, data sync?fully automated.',
    bullets: ['CRM + ERP integration', 'Email/SMS orchestration', 'Approval workflows', 'RPA for back office'],
  },
  {
    title: 'Machine Learning (Optional)',
    desc: 'Predictive models for demand, churn, fraud, or custom embeddings for retrieval.',
    bullets: ['Prediction & scoring', 'Retrieval pipelines', 'Vector databases', 'Fine-tuning & evals'],
  },
  {
    title: 'Websites & Redesigns',
    desc: 'Fast, SEO?ready sites that convert. From landing pages to complex apps.',
    bullets: ['Next.js + Vercel', 'Design systems', 'A/B testing', 'Analytics & SEO'],
  },
  {
    title: 'AI Callers & Messaging',
    desc: 'Voice agents for inbound/outbound + omni?channel chat that books and closes.',
    bullets: ['24/7 voice agents', 'Smart IVR', 'WhatsApp/SMS/Email', 'Calendar & CRM sync'],
  },
  {
    title: 'Dashboards',
    desc: 'Single source of truth?streaming KPIs, alerts, insights for every team.',
    bullets: ['Real?time pipelines', 'Executive reporting', 'Role?based access', 'Anomaly alerts'],
  },
  {
    title: 'Social & Market Management',
    desc: 'End?to?end growth ops?content, scheduling, listening, and campaign automation.',
    bullets: ['Content engine', 'Scheduling & syndication', 'Sentiment & listening', 'Campaign analytics'],
  },
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Solutions for every business</h2>
        <p className="text-slate-300 mb-10 max-w-3xl">Pick and blend what you need. We design custom solutions mapped to your workflows and goals?then ship them reliably, securely, and fast.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="card p-6">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-slate-300 mb-4">{s.desc}</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-nexia-secondary"/> {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
