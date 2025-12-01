"use client";

import Link from "next/link";
import React, { ReactNode, useRef } from "react";
import { motion, useInView } from "motion/react";
import { opacity } from "@/lib/framer";

const CardSectionWrapper = ({
  title,
  description,
  href = null,
  subService,
  children,
}: {
  title: string;
  description?: string;
  href?: string | null;
  subService?: {
    name: string;
    description: string;
  }[];
  children?: ReactNode;
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  return (
    <div>Card Section Wrapper</div>
  );
};

export default CardSectionWrapper;
