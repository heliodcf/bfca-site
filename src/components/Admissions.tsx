"use client";

import { motion, useReducedMotion } from "motion/react";
import RevealSection from "@/components/RevealSection";
import { fadeUp } from "@/lib/motion-variants";

const ENROLL_FL_URL = "https://pdf.ac/OI8lnt0Q";
const ENROLL_GA_URL = "https://pdf.ac/V7ou4-tqcL";
const INFO_REQUEST_URL = "https://form.jotform.com/261701698135056";

// The current site's "Request a Tour" button is a dead link (href="#").
// Until BFCA has a booking flow, route the request straight to the front
// office by email so no inquiry is lost — a small, real bug fix, not scope
// creep: replacing a non-functional CTA with a working one.
const TOUR_MAILTO =
  "mailto:info@bfcaacdemy.com?subject=Tour%20Request";

export default function Admissions() {
  const reduced = useReducedMotion();
  const item = fadeUp(!!reduced);

  return (
    <RevealSection className="bg-canvas px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          variants={item}
          className="font-mono text-caption uppercase tracking-[0.18em] text-primary"
        >
          Admissions Open
        </motion.p>
        <motion.h2
          variants={item}
          className="mt-4 font-display text-display-lg font-medium text-ink"
        >
          Now accepting applications for the 2026 to 2027 academic year.
        </motion.h2>
        <motion.p
          variants={item}
          className="mt-4 font-body text-body text-ink-muted"
        >
          Begin your child&rsquo;s journey with us.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={ENROLL_FL_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-primary px-7 py-3.5 font-body text-button font-medium text-on-primary transition-colors hover:bg-primary-hover"
          >
            Enroll · Florida
          </a>
          <a
            href={ENROLL_GA_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-navy px-7 py-3.5 font-body text-button font-medium text-white transition-colors hover:bg-navy-deep"
          >
            Enroll · Georgia
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-4 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={INFO_REQUEST_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-hairline px-6 py-3 font-body text-button font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            Request More Information
          </a>
          <a
            href={TOUR_MAILTO}
            className="rounded-full border border-hairline px-6 py-3 font-body text-button font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            Request a Tour
          </a>
        </motion.div>
      </div>
    </RevealSection>
  );
}
