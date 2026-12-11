import Image from "next/image";
import { ReactNode } from "react";
import { withBasePath } from "@/lib/site-path";

type HeroSectionProps = {
  image?: string;
  title: string;
  children?: ReactNode;
};

export default function HeroSection({ image, title, children }: HeroSectionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl overflow-hidden">
      {/* Top image with no side margins */}
      {image &&
        <div className="relative w-full h-56 md:h-72 lg:h-80">
          <Image
            src={withBasePath(image)}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
      }
      {/* Content */}
      <div className="p-6 md:p-10">
        <h1 className="text-3xl font-bold mb-6">{title}</h1>
        {children}
      </div>
    </div>
  );
}
