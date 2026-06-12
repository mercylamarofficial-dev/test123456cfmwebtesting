import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import founder from "@/assets/founder-portrait.jpg";
import exec from "@/assets/float-exec.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const metadata: Metadata = {
  title: "Testimonials — CreateForMe",
  description:
    "Real reviews and success stories from clients who turned their goals and requirements into live digital systems with us.",
};

const quotes = [
  {
    img: founder,
    name: "Elena Ross",
    role: "CEO, StrataPay (Fintech)",
    q: "CreateForMe transformed our concept into a high-performance payment system. Beyond simple pages, they built automated hooks, configured reliable database syncing, and set up staging dashboards that made launch seamless.",
  },
  {
    img: exec,
    name: "Marcus Aurelius",
    role: "Founder, FlowGrid (SaaS)",
    q: "Within one week they shipped our custom discord bot and configured database triggers. In 3 weeks, we saw manual operations decrease by 85%. They operate as an extension of our internal tech team.",
  },
  {
    img: blog1,
    name: "Sofia Janssen",
    role: "Operations, HelixDesk (AI Support)",
    q: "Scoping our custom customer service portal was clear and straightforward. The final delivery had clean Tailwind v4 styling, pixel-perfect UX, and an intuitive backend dashboard that our team loves.",
  },
  {
    img: blog3,
    name: "David Cho",
    role: "Product Lead, Lumera Labs (Healthtech)",
    q: "They are quietly relentless. They manage our VPS cloud infrastructure, hook up our custom domains, update SSLs, and execute minor script modifications within hours.",
  },
];

export default function TestimonialsPage() {
  return (
    <div>
      <PageHero
        kicker="Testimonials"
        title="What our clients say."
        sub="Real quotes from companies and teams who trusted CreateForMe to build, automate, and configure their digital ecosystems."
      />
      <section className="container-page py-16 grid md:grid-cols-2 gap-6">
        {quotes.map((q) => (
          <figure key={q.name} className="rounded-2xl bg-surface p-8">
            <blockquote className="font-display text-2xl leading-snug">"{q.q}"</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <img
                src={q.img.src}
                alt={q.name}
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-medium">{q.name}</div>
                <div className="text-xs text-muted-foreground">{q.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </section>
      <Footer />
    </div>
  );
}
