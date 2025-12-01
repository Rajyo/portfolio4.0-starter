"use client";

import React, { useRef, useState } from "react";
import ProjectCard, { ProjectCardType } from "./cards/ProjectCard";
import { useInView, motion } from "motion/react";

type StackType = {
  id: number;
  value: string;
  label: string;
};

const ProjectWorkSection = ({
  stack,
  project,
}: {
  stack: StackType[];
  project: ProjectCardType[];
}) => {
  const [projectStack, setProjectStack] = useState({
    label: "Next.js",
    value: "next.js",
  });

  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div>Project Work Section</div>
  );
};

export default ProjectWorkSection;
