import Image from "next/image";

export default function ProjectCard({
  project,
}) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Image
        src={project.image}
        width={400}
        height={200}
        alt={project.title}
      />

      <div className="p-4">
        <h2 className="font-bold">
          {project.title}
        </h2>

        <p>{project.description}</p>
      </div>
    </div>
  );
}