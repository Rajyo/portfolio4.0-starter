"use client";

import CardSectionWrapper from "@/components/CardSectionWrapper";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { project } from "@/lib/data";
import { ChevronLeft, ChevronRight, Github, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect, useParams } from "next/navigation";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { opacity, slideUpRestInterval } from "@/lib/framer";
import AnimateHeading from "@/components/animate/AnimateHeading";
import AnimateSubHeading from "@/components/animate/AnimateSubHeading";

const WorkSection = ({
  title,
  workSection,
}: {
  title: string;
  workSection: {
    feature?: string;
    description?: string;
    challenge?: string;
    solution?: string;
  }[];
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  return (
    <CardSectionWrapper title={title}>
      <div ref={container} className="flex flex-col gap-4">
        {workSection.map((item, idx) => (
          <>{/* Add Data */}</>
        ))}
      </div>
    </CardSectionWrapper>
  );
};

const WorkSinglePage = () => {
  const { title } = useParams();
  const formattedTitle =
    typeof title === "string" ? decodeURIComponent(title) : "";

  const work = project.find((item) => item.title === formattedTitle);

  if (!work) {
    redirect("/404");
  }

  const previousWork = project.find((item) => item.id === work.id - 1);
  const nextWork = project.find((item) => item.id === work.id + 1);

  return <section className="sm:min-h-[40vh] min-h-[25vh]">Single Work Page</section>;
};

export default WorkSinglePage;
