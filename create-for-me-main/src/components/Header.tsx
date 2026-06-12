"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.png";
import { ArrowUpRight, Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Our Profile" },
  { to: "/services", label: "Services" },
  { to: "/investments", label: "Featured Work" },
  { to: "/process", label: "Process" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when navigation happens
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-ink/5 text-ink">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img src={logo.src} alt="CreateForMe Logo" className="h-9 w-auto object-contain" />
          <span
            className="text-xl tracking-tight font-bold text-ink"
            style={{ fontFamily: "var(--font-logo)" }}
          >
            CreateForMe<span className="text-brand-deep">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {nav.map((n) => {
            const isActive = pathname === n.to;
            return (
              <Link
                key={n.to}
                href={n.to}
                className={
                  "transition-colors duration-250 relative py-1 hover:text-brand-deep " +
                  (isActive ? "text-brand-deep font-bold" : "text-ink/80")
                }
              >
                {n.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-deep rounded-full animate-fade-in-up duration-150" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex rounded-full px-5 py-2.5 text-sm font-semibold bg-ink text-background hover:bg-brand-deep transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md items-center gap-1.5"
          >
            <span>Order Service</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </Link>

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-ink hover:text-brand-deep focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={
          "fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm transition-opacity duration-300 lg:hidden " +
          (isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")
        }
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Drawer Container */}
      <div
        className={
          "fixed top-0 right-0 bottom-0 z-50 w-full max-w-[280px] bg-white p-6 shadow-2xl transition-transform duration-300 ease-out transform lg:hidden " +
          (isMenuOpen ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="flex items-center justify-between pb-6 border-b border-ink/5">
          <span className="font-logo text-base tracking-tight font-bold text-ink">
            CreateForMe<span className="text-brand-deep">.</span>
          </span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-1.5 text-ink hover:text-brand-deep focus:outline-none transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-5 mt-6 font-logo text-base">
          {nav.map((n) => {
            const isActive = pathname === n.to;
            return (
              <Link
                key={n.to}
                href={n.to}
                className={
                  "transition-colors duration-250 py-1 " +
                  (isActive
                    ? "text-brand-deep font-bold border-l-2 border-brand-deep pl-2"
                    : "text-ink/80 hover:text-ink pl-2")
                }
              >
                {n.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-4 rounded-full px-5 py-3 text-center text-sm font-semibold bg-ink text-background hover:bg-brand-deep transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>Order Service</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
