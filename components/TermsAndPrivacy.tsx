"use client";

import { slideUpRestInterval } from "@/lib/framer";
import { useInView, motion } from "motion/react";
import React, { useRef } from "react";

type TermsAndPrivacy = {
  title: string;
  description: string;
};

const TermsAndPrivacy = ({
  termsAndPrivacy,
}: {
  termsAndPrivacy: TermsAndPrivacy[];
}) => {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, {
    margin: "100px 100px -50px -50px",
    once: true,
  });
  return (
    <div>Terms and Privacy</div>
  );
};

export default TermsAndPrivacy;
