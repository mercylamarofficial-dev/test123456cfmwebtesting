import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ArrowUpRight } from "lucide-react";
import stratapay from "@/assets/portfolio-stratapay.jpg";
import helixdesk from "@/assets/portfolio-helixdesk.jpg";
import lumera from "@/assets/portfolio-lumera.jpg";
import flowgrid from "@/assets/portfolio-flowgrid.jpg";

export const metadata: Metadata = {
  title: "Featured Work — CreateForMe",
  description:
    "Browse our case studies and featured digital solutions developed, automated, and launched for our clients.",
};

const items = [
  {
    title: "StrataPay",
    img: stratapay,
    copy: "Core banking rails and payment gateways built and scaled for neobanks and next-gen card issuers.",
    scope: "Core Payment Engine",
    timeline: "5 Weeks",
    service: "Full-Stack Dev",
    stack: "Next.js + AWS",
  },
  {
    title: "HelixDesk",
    img: helixdesk,
    copy: "AI-driven product packaging, sales dashboards, and high-performance customer support desks.",
    scope: "AI Agent Portal",
    timeline: "4 Weeks",
    service: "Tech Operations",
    stack: "Python + Docker",
  },
  {
    title: "Lumera Labs",
    img: lumera,
    copy: "Data-smart healthtech web apps and portals bridging diagnostics and consumer wellness.",
    scope: "B2B2C Web Portal",
    timeline: "3 Weeks",
    service: "Brand & UI/UX",
    stack: "React + Supabase",
  },
  {
    title: "FlowGrid",
    img: flowgrid,
    copy: "No-code automation platforms and database synchronization scripts for complex business workflows.",
    scope: "Workflow Automation",
    timeline: "2 Weeks",
    service: "Automation API",
    stack: "Node.js + GCP",
  },
];

export default function InvestmentsPage() {
  return (
    <div>
      <PageHero
        kicker="Featured Work"
        title="Digital systems engineered to perform."
        sub="A look inside selected custom solutions designed, built, and deployed by CreateForMe."
      />
      <section className="container-page py-16">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-20">
          {items.map((p) => (
            <article key={p.title}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={p.img.src}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-6 font-display text-4xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md">{p.copy}</p>
              <dl className="mt-6 grid grid-cols-4 gap-4 border-t border-ink/10 pt-5 text-xs">
                {[
                  ["Scope", p.scope],
                  ["Timeline", p.timeline],
                  ["Service Group", p.service],
                  ["Deploy Stack", p.stack],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>
      <section className="container-page pb-24">
        <Link
          href="/contact"
          className="block rounded-3xl bg-surface p-12 text-center font-display text-3xl hover:bg-surface-2 transition-colors font-bold"
        >
          <span className="flex flex-col sm:flex-row items-center justify-center gap-2">
            <span>Building something custom?</span>
            <span className="text-brand font-medium inline-flex items-center gap-1">
              Order Custom Service
              <ArrowUpRight className="h-6 w-6 stroke-[2.5]" />
            </span>
          </span>
        </Link>
      </section>
      <Footer />
    </div>
  );
}
