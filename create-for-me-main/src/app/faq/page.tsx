import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "FAQ — CreateForMe",
  description:
    "Find answers to questions about ordering custom services, delivery timelines, hosting stack support, and ownership rights.",
};

const faqs = [
  [
    "How do I order a custom service?",
    "Simply navigate to the order form under 'Order Custom Service', describe what you need, and submit the form. Our engineering team reviews the request and replies with a scoped technical plan and quote within 24 hours.",
  ],
  [
    "What is your typical delivery timeline?",
    "Small projects (automated discord bots, simple script syncs, or custom DNS configurations) take 3–7 business days. Complex custom applications and SaaS platforms take 3–6 weeks.",
  ],
  [
    "Which cloud hosting platforms do you support?",
    "We build and deploy across Vercel, Supabase, Netlify, AWS, Google Cloud, DigitalOcean, and custom Linux VPS (Ubuntu/Debian) instances.",
  ],
  [
    "Do you handle custom domain and DNS setup?",
    "Yes. We configure custom domains, set up SSL security, configure Cloudflare proxy filters, and configure proper SPF, DKIM, and DMARC records for domain emails.",
  ],
  [
    "What code and asset rights do I receive?",
    "You receive full, unrestricted intellectual property ownership of the GitHub repositories, source code files, design assets, logos, and server credentials upon project completion.",
  ],
  [
    "Do you offer post-launch operational support?",
    "Yes. We provide monthly Tech Operations retainers that cover 24/7 site monitoring, daily backups, automated logs, security patches, and minor feature iterations.",
  ],
  [
    "Can you work with existing codebases?",
    "Yes. We can audit, refactor, optimize, or extend existing web applications, migrate stacks (e.g., React to Next.js), and fix complex backend bugs.",
  ],
  [
    "What are your payment terms?",
    "We typically require a 50% start deposit, with the remaining 50% payable upon final delivery and client sign-off on staging.",
  ],
];

export default function FAQPage() {
  return (
    <div>
      <PageHero kicker="FAQ" title="Answers, before you ask." />
      <section className="container-page py-16 grid md:grid-cols-2 gap-x-12 gap-y-8 max-w-6xl">
        {faqs.map(([q, a]) => (
          <div key={q} className="border-t border-ink/10 pt-5">
            <h4 className="font-display text-2xl font-bold">{q}</h4>
            <p className="mt-3 text-sm text-muted-foreground">{a}</p>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}
