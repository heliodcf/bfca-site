"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { assetPath } from "@/lib/asset-path";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";

const PROGRAMS = [
  {
    grades: "Pre-K",
    title: "Early Learning",
    description:
      "Nurturing curiosity and wonder in our youngest students through play, story, and prayer.",
    image: "/images/students/prek-group-painting.png",
  },
  {
    grades: "K to 5",
    title: "Elementary",
    description:
      "Foundations of literacy, numeracy, and the biblical narrative in a joyful learning community.",
    image: "/images/students/library-group-reading.png",
  },
  {
    grades: "6 to 8",
    title: "Middle School",
    description:
      "Developing logic, critical thinking, and depth of character in the formative years.",
    image: "/images/students/upper-school-boy-library.png",
  },
];

const UPPER_SCHOOL = {
  grades: "9 to 12",
  title: "Upper School",
  description:
    "Rigorous university preparation and leadership rooted in a Christian worldview.",
  image: "/images/students/upper-school-classroom.png",
};

export default function Academics() {
  const reduced = useReducedMotion();
  const container = staggerContainer(!!reduced, 0.12);
  const item = fadeUp(!!reduced, 20);

  return (
    <section className="bg-canvas px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={staggerContainer(!!reduced, 0.1)}
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="font-mono text-caption uppercase tracking-[0.18em] text-primary"
          >
            Academic Programs
          </motion.p>
          <motion.h2
            variants={item}
            className="mt-4 font-display text-headline font-medium text-ink lg:whitespace-nowrap"
          >
            A pathway for every stage, from Pre-K to graduation.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {PROGRAMS.map((program) => (
            <motion.article
              key={program.title}
              variants={item}
              className="group overflow-hidden rounded-md border border-hairline bg-surface-1"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg m-2">
                <Image
                  src={assetPath(program.image)}
                  alt={`${program.title} students at Believers Faith Christian Academy`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-mono-label uppercase tracking-[0.1em] text-ink-subtle">
                  Grades {program.grades}
                </p>
                <h3 className="mt-2 font-display text-card-title font-medium text-ink transition-colors duration-300 group-hover:text-primary">
                  {program.title}
                </h3>
                <p className="mt-3 font-body text-body-sm text-ink-muted">
                  {program.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={item}
          className="group mt-6 overflow-hidden rounded-md border border-hairline bg-surface-1 md:flex md:items-stretch"
        >
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg m-2 md:aspect-auto md:w-3/5 md:min-h-[420px]">
            <Image
              src={assetPath(UPPER_SCHOOL.image)}
              alt="Upper School students at Believers Faith Christian Academy"
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:w-2/5 md:p-12">
            <p className="font-mono text-mono-label uppercase tracking-[0.1em] text-ink-subtle">
              Grades {UPPER_SCHOOL.grades}
            </p>
            <h3 className="mt-3 font-display text-display-lg font-medium text-ink transition-colors duration-300 group-hover:text-primary">
              {UPPER_SCHOOL.title}
            </h3>
            <p className="mt-4 max-w-md font-body text-body text-ink-muted">
              {UPPER_SCHOOL.description}
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
