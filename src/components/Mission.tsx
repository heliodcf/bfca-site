"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import RevealSection from "@/components/RevealSection";
import { assetPath } from "@/lib/asset-path";
import { fadeUp, scaleIn } from "@/lib/motion-variants";

export default function Mission() {
  const reduced = useReducedMotion();

  return (
    <RevealSection
      id="mission"
      className="scroll-mt-[76px] bg-navy px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 text-center md:flex-row md:items-center md:gap-20 md:text-left">
        <motion.div variants={scaleIn(!!reduced)} className="shrink-0">
          <Image
            src={assetPath("/images/brand/bfca-crest-icon.png")}
            alt="Believers Faith Christian Academy crest"
            width={520}
            height={470}
            className="h-48 w-auto shrink-0 md:h-72"
          />
        </motion.div>
        <div>
          <motion.p
            variants={fadeUp(!!reduced)}
            className="font-mono text-caption uppercase tracking-[0.18em] text-primary"
          >
            Our Foundation
          </motion.p>
          <motion.p
            variants={fadeUp(!!reduced)}
            className="mt-8 font-display text-display-lg font-medium leading-tight text-white"
          >
            To cultivate wisdom, virtue, and a courageous faith in every
            student, preparing them for lives of purpose and service.
          </motion.p>
          <motion.p
            variants={fadeUp(!!reduced)}
            className="mt-8 font-body text-body-sm uppercase tracking-[0.1em] text-white/50"
          >
            Proverbs 22:6
          </motion.p>
        </div>
      </div>
    </RevealSection>
  );
}
