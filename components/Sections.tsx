// components/Sections.tsx
import { ReactNode } from "react";

type SectionProps = {
    title: string;
    children: ReactNode;
};

export default function Section({ title, children }: SectionProps) {
    return (
        <section className="mb-12">
            {/* Title with underline */}
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <div className="h-0.5 w-32 bg-black dark:bg-white mb-6"></div>
            {/* Content */}
            <div className="space-y-5">{children}</div>
        </section>
    );
}
