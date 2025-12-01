"use client";

import { motion } from "motion/react";

import React from "react";

const AnimateSubHeading = ({ subHeading }: { subHeading: string }) => {
  return (
    <div className="overflow-hidden">
      <motion.h1 initial={{}} animate={{}} transition={{}}>
        {subHeading}
      </motion.h1>
    </div>
  );
};

export default AnimateSubHeading;
