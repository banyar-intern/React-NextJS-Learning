"use client"
import React from "react";
import { projects } from "@/data/projects";
import ProjectCard from "../../components/ProjectCard";

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="grid md:grid-cols-3 gap-5">
        {projects.map(project => (
            <ProjectCard key={project.id} project={project}/>
        ))}
      </div>
    </div>
  );
}
