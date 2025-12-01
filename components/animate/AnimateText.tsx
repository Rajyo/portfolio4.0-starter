"use client";

import { motion, useInView } from "motion/react";

import React, { useRef } from "react";

const AnimateText = ({ text }: { text: string }) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div ref={container} className="overflow-hidden">
      <motion.h1 initial={{}} animate={{}} transition={{}}>
        {text}
      </motion.h1>
    </div>
  );
};

export default AnimateText;
