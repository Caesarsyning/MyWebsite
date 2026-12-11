import Image from "next/image";
import { notFound } from "next/navigation";
import HorizontalCard from "@/components/HorizontalCard";
import { projects } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: [] }, ...projects.map((project) => ({ id: [String(project.id)] }))];
}

export default async function ProjectsPage({ params }: { params: Promise<{ id?: string[] }> }) {
  const { id } = await params;

  if (!id?.length) {
    return (
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-left">My Projects</h1>
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <HorizontalCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              link={`/projects/${project.id}/`}
              time={project.time ?? undefined}
              heightClass="h-50"
              imageClass="md:w-64"
              imageFit="cover"
              titleSize="lg"
            />
          ))}
          {projects.length === 0 && <p className="text-gray-500">No projects yet.</p>}
        </div>
      </section>
    );
  }

  const project = projects.find((entry) => String(entry.id) === id.join("/"));
  if (!project) notFound();

  return (
    <section className="py-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">{project.title}</h1>
      {project.image && (
        <Image
          src={project.image}
          alt={project.title}
          width={1000}
          height={400}
          className="w-full h-72 object-cover rounded-xl shadow-md mb-6"
        />
      )}
      <p className="text-lg text-gray-800 mb-6">{project.description}</p>
      {project.link && (
        <div className="flex gap-4 mt-6">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Visit Project
          </a>
        </div>
      )}
      {project.time && <p className="mt-6 text-gray-500">Project Timeline: {project.time}</p>}
    </section>
  );
}
