"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        <span className="font-medium">Software engineer with 7+ years of experience</span> in{" "}
        <span className="font-medium">full-stack development</span>, system troubleshooting, and technical
        infrastructure. Proven ability to diagnose and resolve{" "}
        <span className="font-medium">complex hardware and software issues</span>, manage user
        accounts and system access, and support network connectivity. Adept at{" "}
        <span className="font-medium">bridging technical and non-technical teams</span>, writing documentation, and delivering{" "}
        <span className="font-medium">end-user support</span> in fast-paced environments. Seeking to apply
        strong <span className="underline">technical and communication skills</span> in an{" "}
        <span className="font-medium">IT Support role</span>.
      </p>
    </motion.section>
  );
}
