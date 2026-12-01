import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { ORGANIZATION_ID, SITE_URL, AREA_SERVED, jsonLdString } from "@/lib/site/company";
import { intakeHref } from "@/lib/intake";
import { ROUTES } from "@/lib/site/config";

export type SolutionFaq = { q: string; a: string };

export type SolutionPageProps = {
  /** Path of the page, e.g. "/locations/oklahoma". Used for structured data. */
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** A direct, quotable answer to the main question the page targets. */
  answer: { question: string; text: string };
  problems: { title: string; body: string }[];
  offerings: { name: string; href: string; body: string }[];
  /** Optional extra section, e.g. the cities and trades served. */
  extra?: { heading: string; items: string[] };
  faqs: SolutionFaq[];
  /** Name of the Service in structured data. */
  serviceName: string;
  serviceType: string;
  /** Overrides the default service area (Arkansas, Oklahoma, United States). */
  areaServed?: unknown;
  ctaSource: string;
};

export function SolutionPage(props: SolutionPageProps) {
  const url = `${SITE_URL}${props.path}`;
  const intake = intakeHref(props.ctaSource);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: props.serviceName,
        serviceType: props.serviceType,
        description: props.intro,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: props.areaServed ?? AREA_SERVED,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: [props.answer, ...props.faqs.map((f) => ({ question: f.q, text: f.a }))].map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.text },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main id="main">
        <section className="relative overflow-hidden hero-glow bg-gradient-to-br from-navy via-navy to-navy-light text-white">
          <div className="absolute inset-0 hero-grid opacity-50" />
          <div className="relative max-w-4xl mx-auto px-6 py-20">
            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-light mb-4">{props.eyebrow}</p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">{props.title}</h1>
            <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">{props.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="primary" size="lg">
                <a href={intake}>
                  Book a Discovery Call <ArrowRight size={16} />
                </a>
              </Button>
              <Link
                href={ROUTES.diagnostic}
                className="inline-flex h-11 items-center rounded-lg border border-white/25 px-5 text-sm font-semibold text-white hover:border-white/60"
              >
                Take the free diagnostic
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 py-14">
          <h2 className="text-xl font-bold text-charcoal mb-3">{props.answer.question}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{props.answer.text}</p>
        </section>

        <section className="bg-white border-y border-gray-200">
          <div className="max-w-5xl mx-auto px-6 py-14">
            <p className="text-orange text-xs font-semibold uppercase tracking-widest mb-6">The problems we solve</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {props.problems.map((p) => (
                <div key={p.title} className="rounded-xl border border-gray-200 bg-background p-5">
                  <h3 className="text-sm font-semibold text-charcoal mb-1.5">{p.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-orange text-xs font-semibold uppercase tracking-widest mb-6">How Anovas helps</p>
          <div className="grid md:grid-cols-3 gap-5">
            {props.offerings.map((o) => (
              <Link
                key={o.name}
                href={o.href}
                className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-orange transition-colors"
              >
                <h3 className="text-sm font-semibold text-charcoal mb-1.5 flex items-center gap-1.5">
                  {o.name}
                  <ArrowRight size={13} className="text-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">{o.body}</p>
              </Link>
            ))}
          </div>
        </section>

        {props.extra && (
          <section className="bg-white border-y border-gray-200">
            <div className="max-w-5xl mx-auto px-6 py-12">
              <h2 className="text-orange text-xs font-semibold uppercase tracking-widest mb-5">{props.extra.heading}</h2>
              <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {props.extra.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle size={14} className="text-orange shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="max-w-3xl mx-auto px-6 py-14">
          <h2 className="text-orange text-xs font-semibold uppercase tracking-widest mb-6">Common questions</h2>
          <div className="space-y-4">
            {props.faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-charcoal mb-1.5">{faq.q}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-navy to-navy-light">
          <div className="max-w-3xl mx-auto px-6 py-14 text-center">
            <p className="text-white/60 text-sm mb-6">
              Tell us where leads, jobs, or payments are slipping. We&apos;ll show you what to fix first.
            </p>
            <Button asChild variant="primary" size="lg">
              <a href={intake}>
                Book a Discovery Call <ArrowRight size={16} />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <MarketingFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
    </div>
  );
}
