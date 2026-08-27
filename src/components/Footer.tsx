import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

const NAV_COLUMNS = [
  {
    heading: "School",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/academics", label: "Academics" },
      { href: "/admissions", label: "Admissions" },
      { href: "/campuses", label: "Campuses" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/calendar", label: "Academic Calendar" },
      { href: "/policies", label: "Policies" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={assetPath("/images/brand/bfca-crest-icon.png")}
                alt=""
                width={520}
                height={470}
                className="h-12 w-auto"
              />
              <p className="font-display text-headline font-medium text-white">
                Believers Faith
                <span className="ml-1 text-primary">.</span>
              </p>
            </div>
            <p className="mt-4 max-w-sm font-body text-body text-white/70">
              A Christ-centered Pre-K to 12 education in Lauderhill, Florida,
              welcoming students of every background.
            </p>
            <address className="mt-6 space-y-1 font-body text-body-sm text-white/70 not-italic">
              <p>7301 West Oakland Park Blvd</p>
              <p>Lauderhill, FL 33319</p>
              <p>
                <a
                  href="tel:+19543097251"
                  className="transition-colors hover:text-primary"
                >
                  (954) 309-7251
                </a>
              </p>
            </address>
            <p className="mt-6 font-mono text-mono-label uppercase tracking-[0.1em] text-white/50">
              Weekly Chapel · Wednesdays, 9:00 AM
            </p>
          </div>

          {NAV_COLUMNS.map((column) => (
            <div key={column.heading}>
              <p className="font-mono text-caption uppercase tracking-[0.18em] text-white/50">
                {column.heading}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-body-sm text-white/70 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="font-body text-body-sm text-white/50">
            &ldquo;Train up a child in the way he should go: and when he is
            old, he will not depart from it.&rdquo;
          </p>
          <p className="mt-4 font-body text-body-sm text-white/40">
            © {new Date().getFullYear()} Believers Faith Christian Academy.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
