"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import { useInView, motion } from "motion/react";
import { opacity, slideUpRestInterval } from "@/lib/framer";
import { useRouter } from "next/navigation";

type BlogSection = {
  title: string;
  description: string;
}[];

export type BlogType = {
  title: string;
  description: string;
  imageUrl: string;
  timeline: string;
  introduction: string;
  sections: (
    | {
        heading: string;
        content: string;
        contentWithSteps?: undefined;
      }
    | {
        heading: string;
        contentWithSteps: (
          | {
              title: string;
              code: string;
              description: string;
            }
          | {
              title: string;
              description: string;
              code?: undefined;
            }
        )[];
        content?: undefined;
      }
  )[];
  bestPractices: {
    title: string;
    description: string;
  }[];
  commonIssuesAndMistakes: {
    title: string;
    description: string;
  }[];
  optimizationTips: {
    title: string;
    description: string;
  }[];
  conclusion: string;
}[];

export const BlogSection = ({
  title,
  blogSection,
}: {
  title: string;
  blogSection: BlogSection;
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  return (
    <div>Blog Section</div>
  );
};

const BlogComponent = ({
  blogs,
  href,
  title,
  blogTitle,
}: {
  blogs: BlogType;
  href: string;
  title: string;
  blogTitle?: string;
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  const router = useRouter();
  return (
    <div>Blog Component</div>
  );
};

export default BlogComponent;
