"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AspectRatio } from "../ui/aspect-ratio";
import { StaticImageData } from "next/image";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { slideUpProjectInterval } from "@/lib/framer";

export type ProjectCardType = {
  id: number;
  cover: StaticImageData;
  title: string;
  repo: string;
  demo: string | null;
  timeline: string;
  techStack: string[];
  mainStack: string;
  info: {
    text: string;
  }[];
  mininfo: string[];
  description: string;
  featuresAndFunctionality: {
    feature: string;
    description: string;
  }[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
};

const ProjectCard = ({
  item,
  idx,
  inView,
}: {
  item: ProjectCardType;
  idx: number;
  inView: boolean;
}) => {
  return (
    <motion.article
      variants={slideUpProjectInterval}
      animate={{}}
      initial=""
      custom={{}}
      className="group flex flex-col overflow-hidden rounded-md border border-(--color-custom-foreground-sevenary) shadow-md shadow-stone-200 hover:border-(--color-main) hover:shadow-none dark:shadow-stone-800"
    >
      <>{/* Add Data */}</>
    </motion.article>
  );
};

export default ProjectCard;
