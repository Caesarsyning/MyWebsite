import { NAME, JOB_TITLE, BIO, LINKS, EDUCATION, EXPERIENCES, SKILLS } from "@/data/home";
import { GraduationCap, Briefcase, Star } from "lucide-react";
import { Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Section from "@/components/Sections";
import Timeline from "@/components/Timeline";
import Grid from "@/components/Grid";
import Button from "@/components/Button";
import TabsWidget from "@/components/TabsWidget";

export default function Home() {
  return (
    <div className="px-8">
      {/* Intro Section */}
      <div className="flex flex-col items-center justify-center gap-4 pb-6 md:flex-row md:gap-8">
        <Image
          src="/images/profile_pic.jpg"
          alt={NAME}
          width={224}
          height={224}
          className="size-56 shrink-0 rounded-full object-cover object-[center_25%] shadow-md md:size-80"
        />

        <div className="flex max-w-xl flex-col gap-3">
          <div>
            <h1 className="text-3xl font-bold">
              {NAME.split(" ")[0]} <span className="text-blue-600">{NAME.split(" ")[1]}</span>
            </h1>
          </div>

          {/* Links */}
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
      <TabsWidget
        defaultTab="Experience"
        tabs={[
          {
            label: "Experience",
            icon: <Briefcase className="w-4 h-4" />,
            content: <Timeline entries={EXPERIENCES} label="Experience" />,
          },
        ]}
      />
    </div>
  );
}
