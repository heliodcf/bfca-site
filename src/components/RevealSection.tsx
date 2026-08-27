"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { staggerContainer } from "@/lib/motion-variants";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  stagger?: number;
};

/**
 * Scroll-triggered reveal wrapper used around whole sections. Orchestrates
 * its children's entrance as a stagger group — each child that carries
 * `variants={fadeUp(...)}` (no `initial`/`animate` of its own) inherits this
 * container's hidden/visible state, so text animates in piece by piece as
 * the section scrolls into view rather than as one flat block.
 */
export default function RevealSection({
  children,
  className,
  id,
  as = "section",
  stagger = 0.14,
}: RevealSectionProps) {
  const reduced = useReducedMotion();
  const Component = as === "div" ? motion.div : motion.section;

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerContainer(!!reduced, stagger)}
    >
      {children}
    </Component>
  );
}
