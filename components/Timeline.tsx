import { withBasePath } from "@/lib/site-path";

type TimelineEntry = {
  title: string;
  employer?: string;
  time: string;
  location?: string;
  description: string;
  link?: string;
};

export default function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
  return (
    <ol aria-label={label} className="py-2">
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.employer ?? ""}-${entry.time}`}
          className="group grid grid-cols-[4.75rem_0.75rem_minmax(0,1fr)] gap-x-2 sm:grid-cols-[10rem_0.75rem_minmax(0,1fr)] sm:gap-x-5"
        >
          <p className="text-right text-xs leading-6 font-medium text-balance text-gray-600 tabular-nums dark:text-gray-300 sm:text-sm sm:leading-6">
            {entry.time}
          </p>
          <span aria-hidden="true" className="relative flex justify-center">
            <span className="absolute top-3 -bottom-3 w-px bg-gray-300 group-last:hidden dark:bg-gray-600" />
            <span className="relative mt-[7px] size-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
          </span>
          <div className="min-w-0 max-w-2xl pb-8 group-last:pb-0">
            <h3 className="text-base leading-6 font-semibold wrap-anywhere text-gray-900 dark:text-white sm:text-lg sm:leading-6">
              {entry.link ? (
                <a href={withBasePath(entry.link)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {entry.title}
                </a>
              ) : entry.title}
            </h3>
            {(entry.employer || entry.location) && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {entry.employer && <span className="font-medium text-gray-800 dark:text-gray-200">{entry.employer}</span>}
                {entry.employer && entry.location && " · "}
                {entry.location}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
