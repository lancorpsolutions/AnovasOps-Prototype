import type { Metadata } from "next";
import { SolutionPage } from "@/components/marketing/solution-page";

export const metadata: Metadata = {
  title: "Missed-Call Text-Back & AI Lead Follow-Up for HVAC, Plumbing and Contractors",
  description:
    "Stop losing jobs to voicemail. Anovas Autopilot texts back every missed call, follows up on leads and quotes, and sends booking reminders for HVAC, plumbing, electrical, roofing, and other service businesses in Arkansas, Oklahoma, and across the U.S.",
  alternates: { canonical: "/solutions/missed-calls" },
};

export default function MissedCallsPage() {
  return (
    <SolutionPage
      path="/solutions/missed-calls"
      eyebrow="Missed calls · Lead follow-up · AI automation"
      title="Never lose another job to a missed call."
      intro="Anovas helps HVAC, plumbing, electrical, roofing, and other home service businesses answer every lead. Anovas Autopilot texts back missed calls within moments, follows up on leads and open quotes, and reminds customers about bookings, so the next caller doesn't hire a competitor while you're on a job."
      answer={{
        question: "What's the best way for an HVAC or contracting business to stop missing calls?",
        text: "Most missed calls come in while the owner or techs are on a job or after hours, and many callers who reach voicemail simply call the next company on the list. The fix is an automated first response: an instant text back to every missed call, followed by automatic lead and quote follow-up until the customer books. Anovas Autopilot does this for local service businesses, and Anovas can add custom AI agents that qualify leads and route them to your team.",
      }}
      problems={[
        { title: "Calls go to voicemail during jobs", body: "Techs and owners can't pick up from a roof or a crawl space. Every unanswered call is a lead a competitor can take." },
        { title: "After-hours leads go cold", body: "Calls and form fills after 5 PM sit until morning, and by then the customer has already booked someone else." },
        { title: "Quotes never get a second touch", body: "Estimates go out and nobody follows up, so jobs you could have won quietly disappear." },
        { title: "No-shows and forgotten appointments", body: "Without reminders, customers forget appointments and crews drive to empty houses." },
      ]}
      offerings={[
        { name: "Anovas Autopilot", href: "/services/autopilot", body: "Missed-call text-back, lead and quote follow-up, booking reminders, invoice nudges, and review requests, running automatically." },
        { name: "AI Agent Services", href: "/services/ai-agents", body: "Custom AI agents that respond to inbound leads, qualify them against your criteria, and hand warm prospects to your team." },
        { name: "AnovasOS", href: "/services/anovasos", body: "One command center for your pipeline, jobs, scheduling, crews, and invoices, so every lead is tracked through to payment." },
      ]}
      extra={{
        heading: "Built for these trades",
        items: ["HVAC", "Plumbing", "Electrical", "Roofing", "Landscaping and lawn care", "Pest control", "Cleaning services", "General contractors", "Other home and local services"],
      }}
      faqs={[
        { q: "Is this an AI receptionist?", a: "Anovas Autopilot covers the part of a receptionist's job that loses the most money: it instantly texts back every missed call and keeps following up until the lead books. For more advanced needs, Anovas builds custom AI agents that qualify leads, answer common questions over text, and route customers to the right person. On a discovery call we'll recommend the right setup for your call volume." },
        { q: "How fast does a missed caller get a response?", a: "The text-back goes out automatically right after the missed call, day or night, so the customer hears from you before they call the next company." },
        { q: "Do I need to replace my phone system?", a: "Usually not. We set up Autopilot around the tools you already use, and we confirm compatibility with your phone and scheduling setup before anything goes live." },
        { q: "Do you work with businesses outside Arkansas and Oklahoma?", a: "Yes. Anovas is based in Little Rock, Arkansas, focuses on Arkansas and Oklahoma, and works with service businesses across the United States." },
      ]}
      serviceName="Missed-call text-back and lead follow-up automation"
      serviceType="Business process automation"
      ctaSource="solutions-missed-calls"
    />
  );
}
