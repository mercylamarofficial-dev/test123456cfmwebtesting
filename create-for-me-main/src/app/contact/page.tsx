"use client";

import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ArrowUpRight } from "lucide-react";

export default function ContactPage() {
  return (
    <div>
      <PageHero
        kicker="Contact"
        title="Fulfill your requirements. Order custom service."
        sub="Tell us what you need built, automated, or hosted. Expect a scoped reply and quote in 24 hours."
      />
      <section className="container-page py-16 grid md:grid-cols-[1.2fr_1fr] gap-12">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you — we've received your requirements and will reply within 24 hours!");
          }}
          className="space-y-5"
        >
          {[
            ["Your name", "text"],
            ["Company / Website", "text"],
            ["Email", "email"],
            ["Project timeline or budget estimate", "text"],
          ].map(([l, t]) => (
            <label key={l} className="block">
              <span className="text-xs tracking-wider uppercase text-muted-foreground">{l}</span>
              <input
                type={t}
                required
                className="mt-2 w-full rounded-xl border border-ink/15 bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand"
              />
            </label>
          ))}
          <label className="block">
            <span className="text-xs tracking-wider uppercase text-muted-foreground">
              What are your digital requirements?
            </span>
            <textarea
              rows={5}
              required
              placeholder="Describe the website, app, discord bot, cloud hosting configuration, or process automation you need done..."
              className="mt-2 w-full rounded-xl border border-ink/15 bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-ink text-background px-8 py-4 text-sm font-semibold hover:bg-brand-deep transition-colors inline-flex items-center gap-1.5"
          >
            <span>Submit Custom Service Request</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </button>
        </form>
        <aside className="space-y-8">
          <div>
            <div className="section-label mb-2">Operational Email</div>
            <a
              href="mailto:hello@createfor.me"
              className="font-display text-2xl font-bold hover:text-brand transition-colors"
            >
              hello@createfor.me
            </a>
          </div>
          <div>
            <div className="section-label mb-2">Offices & Operations</div>
            <p className="text-sm text-muted-foreground">
              Fully remote distributed team of software engineers, designers, and systems
              architects.
            </p>
          </div>
          <div>
            <div className="section-label mb-2">Support & Urgent Requests</div>
            <a
              href="mailto:hello@createfor.me"
              className="text-sm underline hover:text-brand transition-colors"
            >
              support@createfor.me
            </a>
          </div>
        </aside>
      </section>
      <Footer />
    </div>
  );
}
