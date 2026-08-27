"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { assetPath } from "@/lib/asset-path";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";

const ENROLL_FL_URL = "https://pdf.ac/OI8lnt0Q";
const ENROLL_GA_URL = "https://pdf.ac/V7ou4-tqcL";

export default function Hero() {
  const reduced = useReducedMotion();
  const container = staggerContainer(!!reduced, 0.16, 0.1);
  const item = fadeUp(!!reduced, 20);

  const CtaGroup = () => (
    <>
      <motion.div
        variants={item}
        className="mt-5 flex flex-wrap items-center justify-center gap-4"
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

      <motion.div variants={item} className="mt-4 flex justify-center">
        <a
          href="#mission"
          className="inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 font-body text-button font-medium text-ink transition-colors hover:border-primary hover:text-primary"
        >
          Our Mission
          <span aria-hidden="true">↓</span>
        </a>
      </motion.div>
    </>
  );

  const heroAlt =
    "Believers Faith Christian Academy students from Pre-K through Upper School, including a graduating senior in a cap and gown, with the message: Built on faith, driven by purpose. Preparing Kingdom leaders for today and tomorrow.";

  return (
    <section className="relative overflow-hidden bg-canvas">
      {/* Mobile / tablet: image stacked on top, text below on solid canvas */}
      <div className="pt-[76px] lg:hidden">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
          <Image
            src={assetPath("/images/hero-built-on-faith.png")}
            alt={heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_65%]"
          />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="flex flex-col items-center px-6 pb-16 pt-12 text-center md:px-12"
        >
          <motion.p
            variants={item}
            className="font-mono text-body font-semibold uppercase tracking-[0.14em] text-primary"
          >
            Pre-K to 12 · Lauderhill, FL
          </motion.p>
          <motion.p
            variants={item}
            className="mt-6 max-w-md font-display text-headline font-medium leading-snug text-ink"
          >
            A Christ-centered school forming scholars of character,
            conviction, and calling, welcoming students of every background.
          </motion.p>
          <CtaGroup />
        </motion.div>
      </div>

      {/* Desktop: image fills most of the hero edge-to-edge, fading at the
          seam into the text column — image and text never overlap, so the
          headline baked into the photo stays clean and readable. Text sits
          centered in the white area, not pinned to the left edge. */}
      <div className="hidden h-[88vh] min-h-[740px] max-h-[920px] lg:flex">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="flex w-[36%] shrink-0 flex-col items-center justify-center px-10 pt-[76px] text-center xl:w-[34%] xl:px-12"
        >
          <motion.p
            variants={item}
            className="font-mono text-card-title font-semibold uppercase tracking-[0.12em] text-primary"
          >
            Pre-K to 12 · Lauderhill, FL
          </motion.p>
          <motion.p
            variants={item}
            className="mt-5 max-w-md font-display text-headline font-medium leading-snug text-ink"
          >
            A Christ-centered school forming scholars of character,
            conviction, and calling, welcoming students of every background.
          </motion.p>
          <CtaGroup />
        </motion.div>

        <motion.div
          variants={reduced ? undefined : fadeUp(false, 0)}
          initial={reduced ? undefined : "hidden"}
          animate={reduced ? undefined : "visible"}
          className="relative w-[64%] xl:w-[66%]"
        >
          <Image
            src={assetPath("/images/hero-built-on-faith.png")}
            alt={heroAlt}
            fill
            priority
            sizes="66vw"
            className="object-cover object-[50%_58%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-canvas to-transparent xl:w-14"
          />
        </motion.div>
      </div>
    </section>
  );
}
