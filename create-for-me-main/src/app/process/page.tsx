import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import discovery from "@/assets/process-discovery.jpg";
import partnership from "@/assets/process-partnership.jpg";

export const metadata: Metadata = {
  title: "Process — CreateForMe",
  description:
    "Learn how we handle digital services requests: from scoping and design to engineering, deployment, and operational maintenance.",
};

const steps = [
  {
    n: "Step 1",
    t: "Request & Scope",
    d: "Tell us your digital goals or requirements. We analyze them, model data structures, define the technology stack, and issue a clear, transparent scope and pricing schedule.",
    img: discovery,
  },
  {
    n: "Step 2",
    t: "Milestone Plan",
    d: "We structure the project into clear milestones with weekly deliverables. You review mockups, select cloud targets, and approve styling direction before engineers write code.",
    img: partnership,
  },
  {
    n: "Step 3",
    t: "Build & Iteration",
    d: "We write clean, typed code in sprints. We share interactive staging environments so you can test features and request feedback live as they are developed.",
    img: discovery,
  },
  {
    n: "Step 4",
    t: "Deploy & Maintain",
    d: "We launch the project, set up custom domains, configure DNS/SSL certificates, set up automated daily database backups, and connect continuous operational monitoring.",
    img: partnership,
  },
];

export default function ProcessPage() {
  return (
    <div>
      <PageHero
        kicker="Process"
        title="A repeatable delivery rhythm built around your goals."
        sub="Four phases, structured, clear, and transparent at every step."
      />
      <section className="container-page py-16 space-y-6">
        {steps.map((s) => (
          <div
            key={s.n}
            className="grid md:grid-cols-[80px_1fr_1fr] gap-6 bg-surface rounded-2xl p-8 items-center"
          >
            <span className="font-display text-2xl text-ink/40">{s.n}</span>
            <div>
              <h3 className="font-display text-3xl font-bold">{s.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground max-w-md">{s.d}</p>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden">
              <img src={s.img.src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}
