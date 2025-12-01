"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import { useInView, motion } from "motion/react";
import { slideUpRestInterval } from "@/lib/framer";

type EducationType = {
  name: string;
  degree: string;
  course: string;
  date: string;
};

const EducationSection = ({ educations }: { educations: EducationType[] }) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div>Education Section</div>
  );
};

export default EducationSection;
