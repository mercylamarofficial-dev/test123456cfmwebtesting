import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Services — CreateForMe",
  description:
    "Explore our capabilities in Software Development, Branding, Growth marketing, Gaming Utilities, and Tech Operations.",
};

const items = [
  {
    n: "01.",
    t: "Development",
    d: "Premium web apps, Next.js sites, custom databases, reliable APIs, and seamless integrations developed by experienced software engineers.",
    chips: ["Next.js", "React", "TypeScript", "Node.js", "APIs", "Supabase"],
  },
  {
    n: "02.",
    t: "Brand & Content",
    d: "High-end UI/UX designs, custom vector logos, copywriting, color palettes, and digital design systems that command attention.",
    chips: ["UI/UX", "Logos", "Copywriting", "Style Guides", "Asset Pack"],
  },
  {
    n: "03.",
    t: "Growth Service",
    d: "Automated lead generation pipelines, SEO optimization, high-converting checkout funnels, and marketing operations tools.",
    chips: ["SEO", "Lead Generation", "Analytics", "CRM Sync", "Conversion Rate"],
  },
  {
    n: "04.",
    t: "Gaming Utilities",
    d: "Discord bots, community plugins, dedicated hosting configuration, database links, and automated server moderator bots.",
    chips: ["Discord API", "Game Servers", "Automation", "MySQL/PostgreSQL"],
  },
  {
    n: "05.",
    t: "Tech Operations",
    d: "Custom domain configurations, SSL renewals, DNS management, cloud VPS setup, automated backups, and 24/7 site monitoring.",
    chips: ["Cloud VPS", "Docker", "SSL/DNS", "Backups", "Maintenance"],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        kicker="Services"
        title="Five core digital capabilities. One complete solution."
        sub="We don't do generic advice. Every single deliverable is a tangible system that automates, operates, or represents your business online."
      />
      <section className="container-page py-16">
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr_1.2fr] gap-6 py-10 items-start"
            >
              <span className="font-display text-3xl text-ink/60">{s.n}</span>
              <h3 className="font-display text-3xl font-bold">{s.t}</h3>
              <div className="text-sm text-muted-foreground">
                <p>{s.d}</p>
                {s.chips && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-surface border border-ink/10 px-3 py-1 text-xs text-ink"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </div>
  );
}
