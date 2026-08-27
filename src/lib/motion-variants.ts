import type { Variants } from "motion/react";

/**
 * Shared scroll/entrance variants. All animate transform/opacity only —
 * never width/height/top/left — per DESIGN.md's Do's and Don'ts.
 *
 * Each helper accepts `reduced` (from useReducedMotion()) so any caller can
 * collapse the motion to a plain fade when the visitor asked for less motion.
 */

export function fadeUp(reduced: boolean, distance = 24): Variants {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.3 : 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export function fadeIn(reduced: boolean): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: reduced ? 0.3 : 0.6, ease: "easeOut" },
    },
  };
}

export function scaleIn(reduced: boolean): Variants {
  return {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reduced ? 0.3 : 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export function staggerContainer(
  reduced: boolean,
  stagger = 0.12,
  delayChildren = 0,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : stagger,
        delayChildren: reduced ? 0 : delayChildren,
      },
    },
  };
}
