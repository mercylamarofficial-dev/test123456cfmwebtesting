import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const metadata: Metadata = {
  title: "Blog — CreateForMe",
  description:
    "Operating playbooks, code guides, VPS setups, database optimizations, and design checklists from the CreateForMe team.",
};

const posts = [
  {
    img: blog1,
    date: "Feb 24, 2026 · 5 min",
    title: "How to Automate Data Syncing Between Complex Cloud APIs",
    excerpt:
      "Why manual data imports are holding your operations back—and how to build automated pipelines with robust error handlers.",
  },
  {
    img: blog2,
    date: "Feb 12, 2026 · 7 min",
    title: "Next.js 15 and Tailwind v4: Building Premium Aesthetics at Scale",
    excerpt:
      "A guide on using Tailwind CSS v4's new engine with Next.js App Router for pixel-perfect animations.",
  },
  {
    img: blog3,
    date: "Jan 28, 2026 · 6 min",
    title: "Secure VPS Cloud Hosting Setup: A Practical Guide for Tech Ops",
    excerpt:
      "SSH keys, firewall policies, Docker deployments, and backups—setting up Ubuntu VPS instance for production apps.",
  },
  {
    img: blog1,
    date: "Jan 14, 2026 · 8 min",
    title: "How to Build a Custom Discord Bot in Node.js",
    excerpt:
      "Using discord.js, handling database triggers, and configuring continuous deployment on fly.io.",
  },
  {
    img: blog2,
    date: "Jan 6, 2026 · 4 min",
    title: "Custom Domain & DNS Setup: A Checklist for Launches",
    excerpt:
      "DNS registrars, Cloudflare proxies, SSL handshakes, and email record setups simplified.",
  },
  {
    img: blog3,
    date: "Dec 19, 2025 · 5 min",
    title: "Optimizing Supabase Database Queries for Speed",
    excerpt:
      "Indexes, row-level security filters, and custom remote procedures for low-latency web apps.",
  },
];

export default function BlogPage() {
  return (
    <div>
      <PageHero
        kicker="Blog"
        title="Field notes from our engineering team."
        sub="Technical playbooks, VPS cloud guides, styling tricks, and database configuration blueprints."
      />
      <section className="container-page py-16 grid md:grid-cols-3 gap-8">
        {posts.map((p) => (
          <article key={p.title} className="group cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={p.img.src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 text-[11px] tracking-wider uppercase text-muted-foreground">
              {p.date}
            </div>
            <h3 className="mt-2 font-display text-2xl leading-tight font-bold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
          </article>
        ))}
      </section>
      <Footer />
    </div>
  );
}
