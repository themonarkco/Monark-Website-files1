
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion";

interface StepItem {
  step: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
}

const stepsData: StepItem[] = [
  {
    step: "01",
    name: "DISCOVER",
    subtitle: "We listen.",
    description:
      "We deep-dive into your operational realities, map structural advantages, and extract unassailable market truths before outlining the brand dossier.",
    image: "/assets/process-discover.png",
  },
  {
    step: "02",
    name: "DEFINE",
    subtitle: "We figure it out.",
    description:
      "Our analysts construct your competitive matrix, isolate positioning white space, and crystallise the strategic foundations your brand will be built upon.",
    image: "/assets/process-define.png",
  },
  {
    step: "03",
    name: "DESIGN",
    subtitle: "We make it real.",
    description:
      "We translate strategy into cohesive visual systems — identity, language, and form — crafted to command attention and endure scrutiny.",
    image: "/assets/process-design.png",
  },
  {
    step: "04",
    name: "DEPLOY",
    subtitle: "We turn it into action.",
    description:
      "We deliver precise implementation systems and launch your sovereign entity.",
    image: "/assets/process-deploy.png",
  },
];

interface ProcessCardProps {
  item: StepItem;
  index: number;
  progress: MotionValue<number>;
}

function ProcessCard({ item, index, progress }: ProcessCardProps) {
  const ranges = [
    [0, 0.16, 0.30, 0.40],
    [0.16, 0.30, 0.40, 0.56],
    [0.40, 0.56, 0.70, 0.83],
    [0.70, 0.83, 1],
  ];

  const values = [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 1, 1],
  ];

  const opacity = useTransform(
    progress,
    ranges[index],
    values[index]
  );

  const scale = useTransform(
    progress,
    ranges[index],
    index === 0
      ? [1, 1, 0.94, 0.92]
      : index === 3
        ? [0.92, 1, 1]
        : [0.92, 1, 1, 0.94]
  );

  const y = useTransform(
    progress,
    ranges[index],
    index === 0
      ? [0, 0, -12, -20]
      : index === 3
        ? [20, 0, 0]
        : [20, 0, 0, -12]
  );

  const flowerScale = useTransform(
    progress,
    ranges[index],
    index === 0
      ? [0.78, 1, 1.08, 1.12]
      : index === 3
        ? [0.78, 1.08, 1.12]
        : [0.78, 1.08, 1.08, 1.12]
  );

  const flowerRotate = useTransform(
    progress,
    ranges[index],
    index === 0
      ? [-8, 0, 4, 6]
      : index === 3
        ? [-8, 4, 6]
        : [-8, 4, 4, 6]
  );

  return (
    <motion.div
      style={{
        opacity,
        scale,
        y,
        zIndex: 10 + index,
      }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-[92vw] max-w-[500px] h-[450px] sm:h-[480px] rounded-[30px] p-6 sm:p-8 bg-[#0D0D0D] border border-[#F5C518]/20 shadow-[0px_25px_60px_0px_rgba(0,0,0,0.65)] flex flex-col items-center justify-between text-center overflow-hidden">

        {/* Flower illustration */}
        <motion.div
          style={{
            scale: flowerScale,
            rotate: flowerRotate,
          }}
          className="relative w-[150px] h-[150px] sm:w-[170px] sm:h-[170px] flex items-center justify-center"
        >
          <Image
            src={item.image}
            alt={`${item.name} process illustration`}
            fill
            priority={index === 0}
            className="object-contain"
            sizes="170px"
          />
        </motion.div>

        {/* Process content */}
        <div className="flex flex-col items-center gap-1.5 max-w-[400px]">
          <h3 className="font-unbounded font-black text-white text-[24px] sm:text-[28px] leading-tight uppercase">
            {item.name}
          </h3>

          <p className="font-unbounded font-medium text-[#F5C518] text-[11px] sm:text-[12px] uppercase tracking-wider">
            {item.subtitle}
          </p>

          <p className="font-dm-sans font-normal text-[#8E8E93] text-[13px] sm:text-[14px] leading-[1.6] mt-1">
            {item.description}
          </p>
        </div>

        {/* Footer */}
        <div className="w-full flex items-center justify-between border-t border-white/5 pt-3 mt-1">
          <span className="font-unbounded font-bold text-[#F5C518] text-[12px]">
            {item.step} / 04
          </span>

          <span className="font-dm-sans text-[11px] text-white/40 uppercase tracking-widest">
            Scroll to explore
          </span>
        </div>
      </div>
    </motion.div>
  );
}

interface ProcessSectionProps {
  onWorkflowComplete?: (completed: boolean) => void;
}

export function ProcessSection({
  onWorkflowComplete,
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState("01");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.35,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const stepIndex = Math.min(
      3,
      Math.floor(latest * 4)
    );

    setActiveStep(stepsData[stepIndex].step);

    if (onWorkflowComplete) {
      onWorkflowComplete(latest >= 0.99);
    }
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full h-[350vh] bg-[#050505] z-20"
      data-name="how-we-work-scroll-process"
    >
      <div className="sticky top-0 h-[100svh] min-h-[650px] w-full flex flex-col items-center justify-between py-10 sm:py-14 px-4 overflow-hidden">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 max-w-[900px] z-30 pt-2">
          <h2 className="font-unbounded font-black text-[#F5C518] text-[40px] sm:text-[54px] lg:text-[68px] leading-[0.95] tracking-tight uppercase">
            NO MYSTERY.
          </h2>

          <p className="font-garamond italic text-white text-[34px] sm:text-[46px] lg:text-[58px] leading-[1.1] capitalize">
            Just a Process.
          </p>
        </div>

        {/* Scroll-driven process cards */}
        <div className="relative w-full max-w-[500px] h-[450px] sm:h-[480px] flex items-center justify-center my-4">
          {stepsData.map((item, index) => (
            <ProcessCard
              key={item.step}
              item={item}
              index={index}
              progress={smoothProgress}
            />
          ))}
        </div>

        {/* Step Counter */}
        <div className="flex items-center gap-2 z-30 pb-2">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="font-unbounded font-black text-[#F5C518] text-[36px] sm:text-[44px] tracking-tight"
            >
              {activeStep}
            </motion.span>
          </AnimatePresence>

          <span className="font-unbounded font-bold text-white/30 text-[18px]">
            / 04
          </span>
        </div>

        {/* Scroll progress indicator */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left" }}
            className="h-full bg-[#F5C518]"
          />
        </div>
      </div>
    </section>
  );
}
