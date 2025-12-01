"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import Image from "next/image";
import { BlogType } from "./BlogComponent";
import { useInView, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { slideUpRestInterval } from "@/lib/framer";

const BlogMainSection = ({ blogs }: { blogs: BlogType }) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  const router = useRouter();

  return (
    <div>Blog Main Section</div>
  );
};

export default BlogMainSection;
