import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import founder from "@/assets/founder-portrait.jpg";
import exec from "@/assets/float-exec.jpg";

export const metadata: Metadata = {
  title: "Our Profile — CreateForMe",
  description:
    "We are builders, developers, designers, and operational tech experts who back founders and businesses with real execution.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        kicker="Our Profile"
        title="Builder-led execution for the next generation of digital products."
        sub="We've shipped custom applications, automated complex data sync pipelines, designed premium brand assets, and hosted high-scale servers. We don't just recommend—we execute."
      />
      <section className="container-page py-24 grid md:grid-cols-2 gap-12 items-center">
        <img src={founder.src} alt="CreateForMe leadership" className="rounded-2xl w-full" />
        <div>
          <div className="section-label mb-4">Our story</div>
          <h2 className="font-display text-4xl font-bold">Built by builders, for builders.</h2>
          <p className="mt-5 text-muted-foreground">
            CreateForMe was established by a dedicated group of software engineers, designers, and
            automation specialists who saw the friction founders experience when trying to execute
            digital workflows. We bridge that gap by handling the execution.
          </p>
          <p className="mt-4 text-muted-foreground">
            We work side-by-side with your team on the most critical operational challenges:
            building custom applications that perform, automating redundant tasks to free up your
            team, and configuring stable infrastructure that grows with you.
          </p>
        </div>
      </section>
      <section className="container-page pb-24">
        <div className="section-label mb-6 text-center">Our team</div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["Mark Janssen", "Principal Software Engineer"],
            ["Sofia Reyes", "Lead UI/UX Designer"],
            ["Daniel Okafor", "Automations Architect"],
            ["Hana Park", "Tech Operations Lead"],
          ].map(([n, role]) => (
            <div key={n}>
              <img
                src={n === "Mark Janssen" ? founder.src : exec.src}
                alt={n}
                className="rounded-2xl aspect-square object-cover w-full"
                loading="lazy"
              />
              <div className="mt-3 font-display text-xl font-bold">{n}</div>
              <div className="text-xs text-muted-foreground">{role}</div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
