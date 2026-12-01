import type { Metadata } from "next";
import { SolutionPage } from "@/components/marketing/solution-page";

export const metadata: Metadata = {
  title: "Connect Your Business Software: Integration, Automation and AI Implementation",
  description:
    "Anovas Integrated Systems connects your CRM, scheduling, invoicing, phone, and marketing tools into one system, then automates the busywork with AI. Business process automation and AI implementation for small and service businesses in Arkansas, Oklahoma, and the U.S.",
  alternates: { canonical: "/solutions/connect-business-software" },
};

export default function ConnectBusinessSoftwarePage() {
  return (
    <SolutionPage
      path="/solutions/connect-business-software"
      eyebrow="Integrated business systems · Automation · AI implementation"
      title="One connected system instead of ten disconnected tools."
      intro="Anovas Integrated Systems connects the software your business already runs on (CRM, scheduling, invoicing, phones, email, and marketing) into one integrated system, then automates the repetitive work with rules and AI agents. We design it, build it, and run it with you."
      answer={{
        question: "Who can help a small business connect all its software and automate its processes?",
        text: "Anovas Integrated Systems builds integrated business systems for small and local service businesses. We start by mapping how leads, jobs, and payments move through your business, connect the tools involved, and automate the hand-offs that people do by hand today. The result runs on AnovasOS, Anovas Autopilot, and custom AI agents, with Anovas handling implementation and ongoing optimization.",
      }}
      problems={[
        { title: "Data lives in five places", body: "Leads are in one app, jobs in another, invoices in a third, and the real status is in someone's text messages." },
        { title: "People copy and paste between tools", body: "Staff re-enter the same customer and job details over and over, and every re-entry is a chance for an error." },
        { title: "Nobody sees the whole picture", body: "Without one view of pipeline, jobs, and cash, problems surface only after they've cost money." },
        { title: "AI feels promising but unclear", body: "You know AI could save time, but you don't know where to start or which tools to trust." },
      ]}
      offerings={[
        { name: "AnovasOS", href: "/services/anovasos", body: "The command center that ties your pipeline, jobs, scheduling, crews, invoices, automation rules, and SOPs together." },
        { name: "AI Agent Services", href: "/services/ai-agents", body: "Purpose-built AI agents for lead follow-up, reporting, scheduling, and customer communication, integrated with your existing tools." },
        { name: "Anovas Autopilot", href: "/services/autopilot", body: "Ready-made automations for missed calls, follow-up, booking reminders, invoice nudges, and reviews." },
      ]}
      extra={{
        heading: "What we connect and automate",
        items: ["CRM and sales pipeline", "Scheduling and dispatch", "Invoicing and payment follow-up", "Phone, text, and email", "Google Workspace", "Reviews and reputation", "Reporting and owner dashboards", "Job-complete to invoice hand-offs", "Lead routing and qualification"],
      }}
      faqs={[
        { q: "What does AI implementation mean for a small business?", a: "It means putting AI to work on specific, measurable tasks, such as responding to leads, drafting follow-ups, summarizing jobs, or building weekly reports, inside the tools you already use. We scope the highest-value tasks first, build them, and monitor the results." },
        { q: "Do we have to replace the software we already use?", a: "Not necessarily. We start with what you have, connect what works, and only recommend a replacement when a tool is the bottleneck." },
        { q: "How does a project start?", a: "With the free AROS Growth Score diagnostic or a discovery call. We map where leads, jobs, and payments slip through the cracks, then propose a Growth Blueprint and an implementation plan." },
        { q: "Where does Anovas work?", a: "Anovas is based in Little Rock, Arkansas, focuses on businesses in Arkansas and Oklahoma, and works with clients across the United States." },
      ]}
      serviceName="Business software integration and AI implementation"
      serviceType="Business process automation and systems integration"
      ctaSource="solutions-connect-software"
    />
  );
}
