import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/SectionLabel";
import {
  Globe,
  Palette,
  TrendingUp,
  Gamepad2,
  Wrench,
  Settings,
  Cloud,
  Code,
  ArrowUpRight,
} from "lucide-react";
import heroLounge from "@/assets/hero-lounge.jpg";
import stratapay from "@/assets/portfolio-stratapay.jpg";
import helixdesk from "@/assets/portfolio-helixdesk.jpg";
import lumera from "@/assets/portfolio-lumera.jpg";
import flowgrid from "@/assets/portfolio-flowgrid.jpg";
import founder from "@/assets/founder-portrait.jpg";
import testimonialBg from "@/assets/testimonial-bg.jpg";
import floatSpeaker from "@/assets/float-speaker.jpg";
import floatTeam from "@/assets/float-team.jpg";
import floatScreen from "@/assets/float-screen.jpg";
import floatExec from "@/assets/float-exec.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <FloatingIntro />
      <Portfolio />
      <Services />
      <Stats />
      <FounderQuote />
      <Process />
      <Testimonials />
      <BlogTeaser />
      <FaqTeaser />
      <CtaBand />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="container-page pt-8">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={heroLounge.src}
            alt="CreateForMe digital agency work lounge"
            width={1920}
            height={1080}
            className="h-[78vh] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-white/60 text-xs tracking-widest uppercase mb-3 font-semibold animate-fade-in-up">
                Enterprise Digital Ecosystem Platform
              </div>
              <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-white font-bold animate-fade-in-up delay-200">
                Digital Services. Engineered For Everyone.
              </h1>
            </div>
            <Link
              href="/contact"
              className="self-start md:self-end rounded-full bg-white px-6 py-3 text-sm font-medium text-ink hover:bg-white/90 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md whitespace-nowrap inline-flex items-center gap-1.5 animate-fade-in-up delay-400"
            >
              <span>Order a digital Service</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 items-center gap-8 opacity-60">
          {[
            { label: "Development", icon: Code },
            { label: "Brand & Content", icon: Palette },
            { label: "Growth Service", icon: TrendingUp },
            { label: "Gaming Utilities", icon: Gamepad2 },
            { label: "Tech Operations", icon: Wrench },
            { label: "System Nominal", icon: Settings },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-2 font-display text-lg tracking-tight text-ink/70"
            >
              <item.icon className="h-4 w-4 text-brand-deep stroke-[2]" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingIntro() {
  return (
    <section className="relative container-page py-32">
      {/* Animated Floating Figures */}
      <div className="absolute left-[6%] top-12 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden md:block animate-float-1">
        <img src={floatSpeaker.src} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute left-[28%] top-2 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden md:block animate-float-2">
        <img src={floatTeam.src} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute right-[20%] top-32 w-24 h-24 rounded-2xl overflow-hidden shadow-xl hidden md:block animate-float-3">
        <img src={floatTeam.src} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute left-[14%] bottom-10 w-20 h-20 rounded-2xl overflow-hidden shadow-xl hidden md:block animate-float-4">
        <img src={floatScreen.src} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute right-[24%] bottom-0 w-20 h-20 rounded-2xl overflow-hidden shadow-xl hidden md:block animate-float-5">
        <img src={floatExec.src} alt="" className="w-full h-full object-cover" />
      </div>
      <div
        className="absolute left-[10%] bottom-32 w-40 h-24 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, var(--brand) 1px, transparent 1.5px)",
          backgroundSize: "10px 10px",
        }}
      />

      <div className="mx-auto max-w-3xl text-center">
        <p className="font-display text-3xl md:text-5xl leading-[1.15] mb-6 font-semibold">
          <span className="text-brand-deep">
            CreateForMe helps turn your ideas, tasks, and goals
          </span>{" "}
          <span className="text-ink">into real results.</span>{" "}
        </p>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Whatever you need done online, we connect the right people, tools, and systems to make it
          happen. From simple requests to complex projects, we handle the work behind the scenes so
          you can focus on what matters. One request, one place, endless possibilities.
        </p>
      </div>
    </section>
  );
}

const portfolio = [
  {
    title: "Website & App Development",
    icon: Globe,
    img: stratapay,
    copy: "Websites and apps built the way you want, with a professional design, powerful features, and a strong foundation developed by experienced software engineers.",
    btnText: "Order Service",
  },
  {
    title: "Automation",
    icon: Settings,
    img: helixdesk,
    copy: "We build automation systems, bots, APIs, and large-scale operational tools to help your business run more efficiently. From simple tasks to complex workflows, we can automate almost any process and save your time and effort.",
    btnText: "Order Service",
  },
  {
    title: "Cloud Infrastructure Setup",
    icon: Cloud,
    img: lumera,
    copy: "Whether you need help managing large amounts of data, setting up cloud services, connecting custom domains, or configuring hosting, we handle everything for you. We work with all major hosting providers and cloud platforms to ensure your systems run smoothly and reliably.",
    btnText: "Order Service",
  },
  {
    title: "Software & Application",
    icon: Code,
    img: flowgrid,
    copy: "Not just pages of codes but we deliver a whole completed project ready to launch and perform its best, including full deployment pipelines and live-monitoring setups.",
    btnText: "Order Service",
  },
];

function Portfolio() {
  return (
    <section className="container-page py-24">
      <div className="text-center mb-12">
        <SectionLabel>What We Deliver</SectionLabel>
      </div>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
        {portfolio.map((p) => (
          <article key={p.title} className="group flex flex-col justify-between">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
                <img
                  src={p.img.src}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold flex items-center gap-3 text-ink">
                <p.icon className="h-6 w-6 text-brand-deep stroke-[2]" />
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md">{p.copy}</p>
            </div>
            <div className="mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-background hover:bg-brand-deep transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
              >
                <span>{p.btnText}</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 text-center">
        <Link
          href="/investments"
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm hover:bg-ink hover:text-background transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
        >
          <span>View all featured solutions</span>
          <ArrowUpRight className="h-4 w-4 stroke-[2]" />
        </Link>
      </div>
    </section>
  );
}

const services = [
  {
    n: "01.",
    title: "Development",
    icon: Code,
    desc: "Websites, full-stack web applications, custom databases, APIs, and complex integrations.",
    chips: ["Next.js", "React", "TypeScript", "Node.js", "APIs"],
  },
  {
    n: "02.",
    title: "Brand & Content",
    icon: Palette,
    desc: "Visual identity, copywriting, custom logos, graphic assets, and digital styling.",
    chips: ["UI/UX", "Logos", "Copywriting", "Style Guides", "Asset Pack"],
  },
  {
    n: "03.",
    title: "Growth Service",
    icon: TrendingUp,
    desc: "SEO audit, lead scraping pipelines, custom funnels, and marketing operational tools.",
    chips: ["SEO", "Lead Generation", "Analytics", "CRM Sync", "Ads Ops"],
  },
  {
    n: "04.",
    title: "Gaming Utilities",
    icon: Gamepad2,
    desc: "Custom discord bots, game server automation, mod configurations, and community tools.",
    chips: ["Discord API", "Game Servers", "Automation", "Databases"],
  },
  {
    n: "05.",
    title: "Tech Operations",
    icon: Wrench,
    desc: "Regulator-ready architecture, custom hosting setups, custom domains, and backup solutions.",
    chips: ["Cloud VPS", "Docker", "SSL/DNS", "Backups", "Maintenance"],
  },
];

function Services() {
  return (
    <section className="container-page py-24">
      <div className="text-center mb-12">
        <SectionLabel>Digital Service Capabilities</SectionLabel>
      </div>
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {services.map((s, i) => (
          <li
            key={s.n}
            className={
              "grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr_1.2fr] gap-6 py-8 items-start " +
              (i === 0 ? "bg-surface rounded-2xl px-6 my-3 border-y-0" : "")
            }
          >
            <div className="flex items-center gap-4">
              <span className="font-display text-3xl text-ink/60">{s.n}</span>
              <s.icon className="h-6 w-6 text-brand-deep stroke-[1.5] hidden md:block" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold flex items-center gap-3 text-ink">
              <s.icon className="h-6 w-6 text-brand-deep stroke-[1.5] md:hidden" />
              {s.title}
            </h3>
            <div className="text-sm text-muted-foreground">
              <p className="mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-background border border-ink/10 px-3 py-1 text-xs text-ink"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: "250+", l: "Digital requests completed" },
    { n: "99.9%", l: "System nominal operational status" },
    { n: "15K+", l: "Engineering and design hours logged" },
    { n: "96%", l: "Client retention and recurring task rate" },
  ];
  return (
    <section className="container-page py-24">
      <div className="text-center mb-10">
        <SectionLabel>CreateForMe in numbers</SectionLabel>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-y border-ink/10 py-12">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="font-display text-5xl md:text-7xl text-brand-deep tracking-tight font-bold">
              {s.n}
            </div>
            <div className="mt-3 text-xs text-muted-foreground max-w-[180px]">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="mt-12 grid md:grid-cols-[1fr_1.5fr] gap-10">
        <p className="font-display text-2xl text-brand">
          Our approach is clear: we combine deep technical expertise with efficient system
          automation to deliver projects on time, on budget, and built to scale.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We don't underpromise or over-engineer. Instead, we invest our expertise directly into
          building the tools, platforms, and automated pipelines you need to grow. What we track is
          simple: delivery speed, security, and absolute client satisfaction.
        </p>
      </div>
    </section>
  );
}

function FounderQuote() {
  return (
    <section className="container-page py-16">
      <div className="rounded-3xl bg-accent p-8 md:p-12 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
          <p className="font-display text-2xl md:text-3xl text-ink leading-tight">
            "With CreateForMe, we moved our entire operational logistics onto an automated
            dashboard. Database syncing takes under 5 minutes, custom pipelines run 24/7, and our
            manual workflow is completely eliminated."
          </p>
          <Link
            href="/testimonials"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-background px-5 py-2.5 text-xs font-semibold hover:bg-brand-deep transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
          >
            <span>Read Testimonials</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
          </Link>
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-2xl">
          <img
            src={founder.src}
            alt="Founder portrait"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      n: "Step 1",
      title: "Discover & Scope",
      desc: "Tell us what you need. We review the request, scope the software stack, outline data models, and provide a clear timeline with pricing.",
    },
    {
      n: "Step 2",
      title: "Build, Ship & Monitor",
      desc: "Our engineers build, deploy, configure custom domains, set up robust backups, and deliver a fully operational project ready to perform.",
    },
  ];
  return (
    <section className="container-page py-24">
      <div className="text-center mb-12">
        <SectionLabel>Delivery Process</SectionLabel>
      </div>
      <div className="space-y-6">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className="grid grid-cols-[80px_1fr_1fr] gap-6 bg-surface rounded-2xl p-8 items-center"
          >
            <span className="font-display text-2xl text-ink/40">{s.n}</span>
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground max-w-md">{s.desc}</p>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden">
              <img
                src={i === 0 ? floatScreen.src : floatExec.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="container-page py-24">
      <div className="text-center mb-10">
        <SectionLabel>Client Testimonials</SectionLabel>
      </div>
      <div className="relative overflow-hidden rounded-3xl">
        <img
          src={testimonialBg.src}
          alt=""
          className="w-full h-[520px] object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 to-ink/15" />
        <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-between">
          <h2 className="font-display text-4xl md:text-5xl text-white max-w-xl font-bold">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
            <blockquote className="rounded-2xl bg-white/95 p-6 text-sm text-ink">
              "CreateForMe took our conceptual wireframes and turned them into a production-grade
              web application in three weeks. Flawless code quality, incredible style, and reliable
              APIs."
            </blockquote>
            <blockquote className="rounded-2xl bg-white/95 p-6 text-sm text-ink">
              "They manage our complete cloud infrastructure and automations. We focus entirely on
              customer acquisition while they handle hosting, performance, and monitoring behind the
              scenes."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

const posts = [
  {
    img: blog1,
    date: "February 24, 2026 · 5 min",
    title: "How to Automate Data Syncing Between Complex Cloud APIs",
  },
  {
    img: blog2,
    date: "February 12, 2026 · 7 min",
    title: "Next.js 15 and Tailwind v4: Building Premium Aesthetics at Scale",
  },
  {
    img: blog3,
    date: "January 28, 2026 · 6 min",
    title: "Secure VPS Cloud Hosting Setup: A Practical Guide for Tech Ops",
  },
];

function BlogTeaser() {
  return (
    <section className="container-page py-24">
      <div className="text-center mb-10">
        <SectionLabel>Insights & Resources</SectionLabel>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p) => (
          <article key={p.title} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src={p.img.src}
                alt=""
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <div className="text-[10px] tracking-wider uppercase opacity-85">{p.date}</div>
                <h3 className="mt-2 font-display text-2xl leading-tight font-semibold">
                  {p.title}
                </h3>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
        >
          <span>See All Articles</span>
          <ArrowUpRight className="h-4 w-4 stroke-[2]" />
        </Link>
      </div>
    </section>
  );
}

function FaqTeaser() {
  const faqs = [
    [
      "How do I order a custom service?",
      "Simply fill out the custom form under 'Order custom service' with your details and description of what you are building. Our tech team scopes the solution and replies in 24 hours.",
    ],
    [
      "What is your typical delivery timeline?",
      "Simply write a message detailing what you need. Automations and simple scripts take 3–7 business days, whereas larger enterprise SaaS portals take 3–6 weeks.",
    ],
    [
      "Which hosting platforms do you support?",
      "We work with Vercel, Supabase, AWS, GCP, digital ocean VPS setups, and custom server configurations.",
    ],
    [
      "Do you provide source code ownership?",
      "Absolutely. You receive full ownership of git repositories, codes, assets, and configured configurations.",
    ],
  ];
  return (
    <section className="container-page py-24">
      <div className="text-center mb-10">
        <SectionLabel>FAQ</SectionLabel>
      </div>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-5xl mx-auto">
        {faqs.map(([q, a]) => (
          <div key={q} className="border-t border-ink/10 pt-5">
            <h4 className="font-display text-xl font-bold">{q}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="container-page pb-24">
      <div className="rounded-3xl bg-ink text-background p-12 md:p-20 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
          <div className="text-brand text-xs tracking-wider uppercase mb-2 font-bold">
            Need a Custom Solution?
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] font-bold">
            Fulfill your requirements{" "}
            <span className="text-white/50">and solve all your digital problems.</span>
          </h2>
        </div>
        <Link
          href="/contact"
          className="justify-self-start md:justify-self-end rounded-full bg-white text-ink px-8 py-4 text-sm font-semibold hover:bg-white/90 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md inline-flex items-center gap-1.5"
        >
          <span>Order Custom Service</span>
          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
        </Link>
      </div>
    </section>
  );
}
