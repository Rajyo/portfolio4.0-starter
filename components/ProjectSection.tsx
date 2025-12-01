"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import { useInView } from "motion/react";
import ProjectCard, { ProjectCardType } from "./cards/ProjectCard";
import { motion } from "motion/react";

const ProjectSection = ({ project }: { project: ProjectCardType[] }) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div>Project Section</div>
  );
};

export default ProjectSection;
