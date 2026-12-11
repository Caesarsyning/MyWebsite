import Image from "next/image";

type VerticalCardProps = {
  title: string;
  description: string;
  image?: string;
  link?: string;
  tag?: string;
  width?: number;
  height?: number;
};

export default function VerticalCard({
  title,
  description,
  image = '',
  link = "#",
  tag,
  width = 400,
  height = 300,
}: VerticalCardProps) {
  return (
    <div className="w-full max-w-md mx-auto bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 hover:shadow-md transition">
      {/* Image */}
      <a href={link || "#"}>
        {image ? <Image
          className="rounded-t-lg object-cover w-full h-48"
          src={image}
          alt={title}
          width={width}
          height={height}
        /> : ""}

        {/* Content */}
        <div className="p-5 flex flex-col justify-between">
          <div>
            <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              {title}
            </h5>
            <p className="mb-3 text-sm font-normal text-gray-700 dark:text-gray-400 line-clamp-2">
              {description}
            </p>

          </div>

          {/* Footer: Tag + Button */}
          <div className="flex items-center justify-between mt-3">
            {tag && (
              <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-white">
                {tag}
              </span>
            )}
            <a
              href={link}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Read more
              <svg
                className="w-3.5 h-3.5 ml-2 rtl:rotate-180"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>
      </a>
    </div>

  );
}
