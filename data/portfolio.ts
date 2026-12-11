import blogData from "./blogs.json";
import projectData from "./projects.json";

type BlogPost = {
  id: number;
  title: string;
  content: string;
  date_created: string;
  category?: string | null;
  image?: string | null;
};

type Project = {
  id: number;
  title: string;
  description: string;
  time?: string | null;
  link?: string | null;
  image?: string | null;
};

export const blogs: BlogPost[] = [...blogData].sort(
  (a: BlogPost, b: BlogPost) => Date.parse(b.date_created) - Date.parse(a.date_created)
);
export const projects: Project[] = projectData;
