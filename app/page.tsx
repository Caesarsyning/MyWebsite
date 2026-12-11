import { BIO, EXPERIENCES, LINKS, NAME } from "@/data/home";
import { Briefcase, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Timeline from "@/components/Timeline";
import { withBasePath } from "@/lib/site-path";

export default function Home() {
  const [firstName, ...restOfName] = NAME.split(" ");

  return (
    <div className="sm:px-8">
      <div className="flex flex-col items-center justify-center gap-4 pb-6 md:flex-row md:gap-8">
        <Image
          src={withBasePath("/images/profile_pic.webp")}
          alt={NAME}
          width={224}
          height={224}
          priority
          className="size-56 shrink-0 rounded-full object-cover object-[center_25%] shadow-md md:size-80"
        />

        <div className="flex max-w-xl flex-col gap-3">
          <h1 className="text-3xl font-bold">
            {firstName} <span className="text-blue-600 dark:text-blue-400">{restOfName.join(" ")}</span>
          </h1>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-gray-600 dark:text-gray-300">
            <a href={LINKS.linkedin} target="_blank" className="hover:text-blue-600 flex items-center gap-1">
              <Linkedin className="w-5 h-5" /> LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" className="hover:text-blue-600 flex items-center gap-1">
              <Github className="w-5 h-5" /> GitHub
            </a>
            <a href={LINKS.email} className="hover:text-blue-600 flex items-center gap-1">
              <Mail className="w-5 h-5" /> Email
            </a>
          </div>

          <p className="text-gray-700 dark:text-gray-400 leading-relaxed">
            {BIO}
          </p>
        </div>
      </div>
      <section aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="mb-6 border-b border-gray-200 dark:border-gray-700">
          <span className="inline-flex items-center gap-2 border-b-2 border-blue-600 p-4 text-sm font-medium text-blue-600 dark:border-blue-400 dark:text-blue-400">
            <Briefcase className="size-4" aria-hidden="true" /> Experience
          </span>
        </h2>
        <Timeline entries={EXPERIENCES} label="Experience" />
      </section>
    </div>
  );
}
