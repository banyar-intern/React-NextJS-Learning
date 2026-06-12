"use client"
import React from "react";
import { projects } from "@/data/projects";
import ProjectCard from "../components/ProjectCard";
import { useState } from "react";

export default function Projects() {
  const [search, setSearch] = useState("");
  const filtered = projects.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase),
  );
  return (
    <div className="max-w-6xl mx-auto p-8">
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full mb-6"
      />
      <div className="grid md:grid-cols-3 gap-5">
        {filtered.map(project => (
            <ProjectCard key={project.id} project={project}/>
        ))}
      </div>
    </div>
  );
}
