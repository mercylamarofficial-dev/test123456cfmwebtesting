import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink text-background mt-32">
      <div className="container-page py-20 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-display text-3xl font-bold">
            CreateForMe<span className="text-brand">.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            Fulfill your requirements and solve all your digital problems. One request, one place,
            endless possibilities.
          </p>
        </div>
        <FooterCol
          title="Company"
          links={[
            ["Our Profile", "/about"],
            ["Process", "/process"],
            ["Services", "/services"],
            ["Blog", "/blog"],
          ]}
        />
        <FooterCol
          title="Services"
          links={[
            ["Featured Work", "/investments"],
            ["Testimonials", "/testimonials"],
            ["FAQ", "/faq"],
          ]}
        />
        <FooterCol
          title="Contact"
          links={[
            ["Order Custom Service", "/contact"],
            ["hello@createfor.me", "/contact"],
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-wrap items-center justify-between text-xs text-white/50">
          <span>
            © 2026 CreateForMe · Enterprise Digital Ecosystem Platform. All rights reserved.
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Status: System Nominal
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="section-label text-white/60 mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map(([l, href]) => (
          <li key={l}>
            <Link href={href} className="text-white/85 hover:text-white">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
