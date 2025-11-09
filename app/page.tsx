import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Process } from '@/components/Process';
import { Work } from '@/components/Work';
import { Pricing } from '@/components/Pricing';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Process />
      <Work />
      <Pricing />
      <section id="contact" className="section">
        <div className="container grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Tell us what you need</h2>
            <p className="text-slate-300 mb-6 max-w-2xl">Share your goals and constraints?we?ll return a clear proposal with timeline and budget within 1 business day.</p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-nexia-secondary"/> Outcome?based scoping and pricing</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-nexia-secondary"/> Security and privacy best practices</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-nexia-secondary"/> Weekly demos during build</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
