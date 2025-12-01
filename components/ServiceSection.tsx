"use client";

import React, { useRef } from "react";
import CardSectionWrapper from "./CardSectionWrapper";
import { useInView, motion } from "motion/react";
import { slideUpRestInterval } from "@/lib/framer";

export type ServiceType = {
  service: string;
  description: string;
  subService: {
    name: string;
    description: string;
  }[];
};

const ServiceSection = ({ services }: { services: ServiceType[] }) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  return (
    <div>Service Section</div>
  );
};

export default ServiceSection;
