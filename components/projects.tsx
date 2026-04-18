"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.5);

  return (
    <section ref={ref} id="projects" className="scroll-mt-28 mb-28">
      <SectionHeading>My projects</SectionHeading>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className={
              index === projectsData.length - 1
                ? "lg:col-span-2 lg:flex lg:justify-center"
                : ""
            }
          >
            <Project {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}
