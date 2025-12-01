"use client";

import React from "react";
import { AspectRatio } from "./ui/aspect-ratio";
import Image from "next/image";
import AnimateHeading from "./animate/AnimateHeading";
import AnimateText from "./animate/AnimateText";
import { motion } from "motion/react";
import { slideUpRestInterval } from "@/lib/framer";

type PageMainSectionType = {
  title: string;
  headline: string;
  paragraph: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
};

const PageMainSection = ({
  title,
  headline,
  paragraph,
  imageUrl,
  imageAlt,
}: PageMainSectionType) => {
  return (
    <div>Page Main Section</div>
  );
};

export default PageMainSection;
