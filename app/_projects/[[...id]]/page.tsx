import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { withBasePath } from "@/lib/site-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: [] }, ...projects.map((project) => ({ id: [String(project.id)] }))];
}

function ProjectList() {
  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">My Projects</h1>
      {projects.length ? (
        <ul className="flex flex-col gap-6">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                href={`/projects/${project.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md md:min-h-50 md:flex-row md:items-center dark:border-gray-700 dark:bg-gray-800"
              >
                {project.image && (
                  <Image
                    src={withBasePath(project.image)}
                    alt=""
                    width={600}
                    height={300}
                    className="h-48 w-full shrink-0 rounded-2xl object-cover p-2 md:w-64"
                  />
                )}
                <div className="min-w-0 p-6">
                  <h2 className="text-2xl font-bold tracking-tight wrap-anywhere text-gray-900 dark:text-white">
                    {project.title}
                  </h2>
                  {project.time && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{project.time}</p>}
                  <p className="mt-2 line-clamp-3 text-sm text-gray-700 dark:text-gray-300">{project.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">No projects yet.</p>
      )}
    </section>
  );
}

export default async function ProjectsPage({ params }: { params: Promise<{ id?: string[] }> }) {
  const { id } = await params;
  if (!id?.length) return <ProjectList />;

  const project = projects.find((entry) => String(entry.id) === id.join("/"));
  if (!project) notFound();

  return (
    <section className="py-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 wrap-anywhere dark:text-white">{project.title}</h1>
      {project.image && (
        <Image
          src={withBasePath(project.image)}
          alt={project.title}
          width={1000}
          height={400}
          className="w-full h-72 object-cover rounded-xl shadow-md mb-6"
        />
      )}
      <p className="text-lg text-gray-800 mb-6 dark:text-gray-200">{project.description}</p>
      {project.link && (
        <div className="flex gap-4 mt-6">
          <a
            href={withBasePath(project.link)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Visit Project
          </a>
        </div>
      )}
      {project.time && <p className="mt-6 text-gray-500 dark:text-gray-400">Project Timeline: {project.time}</p>}
    </section>
  );
}
