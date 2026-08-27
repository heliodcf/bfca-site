"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import { cn } from "@/lib/cn";

const ENROLL_FL_URL = "https://pdf.ac/OI8lnt0Q";
const ENROLL_GA_URL = "https://pdf.ac/V7ou4-tqcL";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/calendar", label: "Calendar" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[76px] border-b border-transparent bg-canvas/60 backdrop-blur-sm transition-colors duration-200",
        scrolled && "border-hairline bg-canvas/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center" aria-label="Believers Faith Christian Academy, homepage">
          <Image
            src={assetPath("/images/brand/bfca-wordmark.png")}
            alt="Believers Faith Christian Academy"
            width={826}
            height={151}
            priority
            className="h-11 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-mono-label uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ENROLL_FL_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-primary px-5 py-2.5 font-body text-button font-medium text-on-primary transition-colors hover:bg-primary-hover sm:inline-flex"
          >
            Enroll · FL
          </a>
          <a
            href={ENROLL_GA_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-navy px-5 py-2.5 font-body text-button font-medium text-white transition-colors hover:bg-navy-deep md:inline-flex"
          >
            Enroll · GA
          </a>
        </div>
      </div>
    </header>
  );
}
