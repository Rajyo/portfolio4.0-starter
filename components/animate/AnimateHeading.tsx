"use client";

import { motion } from "motion/react";
import React from "react";


const containerVariants = {
  hidden: {},
  show: {},
};

const childVariants = {
  hidden: {},
  show: {},
};

const AnimateHeading = ({ heading }: { heading: string }) => {
  return (
    <motion.ul
      className="flex"
      variants={containerVariants}
      initial=""
      animate=""
    >
      {heading.split("").map((item, idx) => (
        <motion.li variants={childVariants} key={idx}>
          {item === " " ? <span className="text-transparent">-</span> : item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default AnimateHeading;
