"use client";

import { motion, useReducedMotion } from "motion/react";
import RevealSection from "@/components/RevealSection";
import { fadeUp } from "@/lib/motion-variants";

export default function Testimonial() {
  const reduced = useReducedMotion();

  return (
    <RevealSection className="bg-navy-deep px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          variants={fadeUp(!!reduced)}
          className="font-display text-accent-quote italic font-medium leading-relaxed text-white"
        >
          &ldquo;The teachers at Believers Faith don&rsquo;t just instruct our
          children. They know them, love them, and see who God made them to
          be.&rdquo;
        </motion.p>
        <motion.p
          variants={fadeUp(!!reduced)}
          className="mt-8 font-mono text-caption uppercase tracking-[0.18em] text-primary"
        >
          The Okafor Family · Parents, Class of &apos;28
        </motion.p>
      </div>
    </RevealSection>
  );
}
