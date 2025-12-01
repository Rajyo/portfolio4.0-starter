"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import { useInView, motion } from "motion/react";
import { slideUpRestInterval } from "@/lib/framer";

type TechnicalStackType = {
  id: number;
  title: string;
  stack: string[];
};

const TechStackSection = ({
  technicalStack,
}: {
  technicalStack: TechnicalStackType[];
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div>Tech Stack Section</div>
  );
};

export default TechStackSection;
