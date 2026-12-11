import { Beer, Camera, Film } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import TabsWidget from "@/components/TabsWidget";
import { INTERESTS } from "@/data/home";
import savedHobbies from "@/data/hobbies.json";

type Hobby = {
  title: string;
  description: string;
  slug: string;
  icon?: string | null;
};

const hobbies: Hobby[] = savedHobbies.length ? savedHobbies : INTERESTS;

export default function HobbiesPage() {
  return (
    <HeroSection title="My Hobbies">
      <TabsWidget
        queryParam="tab"
        tabs={hobbies.map((hobby) => {
          const Icon = hobby.slug === "photography" ? Camera : hobby.slug === "bartending" ? Beer : Film;
          return {
            label: hobby.title,
            slug: hobby.slug,
            icon: <Icon className="w-4 h-4" />,
            content: <p className="text-gray-700 dark:text-gray-300">{hobby.description}</p>,
          };
        })}
      />
    </HeroSection>
  );
}
