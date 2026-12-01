import type { Metadata } from "next";
import { SolutionPage } from "@/components/marketing/solution-page";

export const metadata: Metadata = {
  title: "Business Automation, CRM and AI for Arkansas Service Businesses",
  description:
    "Anovas Integrated Systems helps Arkansas HVAC, plumbing, electrical, roofing, landscaping, and other service businesses automate lead follow-up, connect their software, and put AI to work. Anovas is headquartered in Little Rock, Arkansas.",
  alternates: { canonical: "/locations/arkansas" },
};

const AREA = { "@type": "State", name: "Arkansas", containedInPlace: { "@type": "Country", name: "United States" } };

export default function ArkansasPage() {
  return (
    <SolutionPage
      path="/locations/arkansas"
      eyebrow="Arkansas · Service businesses"
      title="Business systems and AI automation for Arkansas service businesses."
      intro="Anovas Integrated Systems helps Arkansas contractors and home service businesses capture every lead, follow up automatically, and run jobs, crews, and invoices from one connected system. Anovas is headquartered in Little Rock, Arkansas."
      answer={{
        question: "Who helps Arkansas contractors and service businesses automate their business?",
        text: "Anovas Integrated Systems works with HVAC, plumbing, electrical, roofing, landscaping, pest control, and other service businesses in Arkansas. We set up missed-call text-back and lead follow-up with Anovas Autopilot, run pipeline, jobs, and invoicing in AnovasOS, build custom AI agents, and connect the software you already use. Anovas is headquartered in Little Rock, Arkansas.",
      }}
      problems={[
        { title: "Missed calls during busy season", body: "When the weather turns, call volume spikes and calls go to voicemail while crews are on jobs." },
        { title: "Leads and quotes without follow-up", body: "Estimates go out and nobody follows up, so winnable jobs go to competitors." },
        { title: "Jobs and invoices tracked by hand", body: "Status lives in texts and spreadsheets, finished work waits days to be invoiced, and cash flow suffers." },
        { title: "Too many disconnected tools", body: "CRM, scheduling, invoicing, and marketing tools don't talk to each other, so your team does the hand-offs manually." },
      ]}
      offerings={[
        { name: "Anovas Autopilot", href: "/services/autopilot", body: "Missed-call text-back, lead and quote follow-up, booking reminders, invoice nudges, and review generation." },
        { name: "AnovasOS", href: "/services/anovasos", body: "Pipeline, jobs, scheduling, crews, invoices, and automation rules in one command center." },
        { name: "Software integration and AI", href: "/solutions/connect-business-software", body: "We connect your existing tools and build AI agents for follow-up, reporting, and scheduling." },
      ]}
      extra={{
        heading: "Serving businesses across Arkansas, including",
        items: ["Little Rock", "North Little Rock", "Conway", "Benton and Bryant", "Fayetteville", "Springdale", "Rogers", "Bentonville", "Fort Smith", "Jonesboro", "Hot Springs", "Pine Bluff"],
      }}
      faqs={[
        { q: "Do you work with businesses in my part of Arkansas?", a: "Yes. We work with service businesses throughout Arkansas, from owner-operators to multi-location companies. Anovas is headquartered in Little Rock, Arkansas." },
        { q: "Which trades do you work with?", a: "HVAC, plumbing, electrical, roofing, landscaping and lawn care, pest control, cleaning, general contracting, and other local and home service businesses." },
        { q: "How do we get started?", a: "Take the free 3-minute AROS Growth Score diagnostic or book a discovery call. We'll show you where leads, jobs, or payments are slipping and what to fix first." },
        { q: "Can you also help with our website, Google Business Profile, and branding?", a: "Yes. Alongside our software, we offer website design, local SEO and Google Business Profile management, branding, and business formation guidance." },
      ]}
      serviceName="Business automation and integrated systems for Arkansas service businesses"
      serviceType="Business process automation"
      areaServed={AREA}
      ctaSource="locations-arkansas"
    />
  );
}
