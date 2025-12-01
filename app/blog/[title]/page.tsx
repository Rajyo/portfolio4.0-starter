"use client";

import BlogComponent, { BlogSection } from "@/components/BlogComponent";
import { blogs } from "@/lib/data";
import { redirect, useParams } from "next/navigation";
import React, { useRef } from "react";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import SyntaxHighlighter from "react-syntax-highlighter";
import AnimateText from "@/components/animate/AnimateText";
import { motion, useInView } from "motion/react";
import { opacity } from "@/lib/framer";
import AnimateSubHeading from "@/components/animate/AnimateSubHeading";

const BlogSinglePage = () => {
  const { title } = useParams();
  const decodedTitle =
    typeof title === "string" ? decodeURIComponent(title) : "";

  const blog = blogs.find((item) => item.title === decodedTitle);

  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });

  if (!blog) {
    redirect("/404");
  }

  return (
    <section className="sm:min-h-[40vh] min-h-[25vh]">Single Blog Page</section>
  );
};

export default BlogSinglePage;
