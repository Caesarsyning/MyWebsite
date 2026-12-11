import Image from "next/image";

type CardProps = {
  title: string;
  description: string;
  image?: string | null;
  imageWidth?: number;
  imageHeight?: number;
  link?: string;
  heightClass?: string;
  imageClass?: string;
  time?: string;
  titleSize?: "sm" | "md" | "lg";
  imageFit?: "cover" | "contain"; // NEW
};

export default function HorizontalCard({
  title,
  description,
  image,
  imageWidth = 600,
  imageHeight = 300,
  link = "#",
  heightClass = "h-48",
  imageClass = "md:w-48",
  time,
  titleSize = "md",
  imageFit = "cover", // default for projects
}: CardProps) {
  const sizeClasses = {
    sm: "text-lg font-semibold",
    md: "text-xl font-semibold",
    lg: "text-2xl font-bold",
  };

  return (
    <a
      {...(link ? { href: link, target: "_blank" } : {})}
      className={`flex flex-col md:flex-row items-center w-full ${heightClass} 
                  bg-white border border-gray-200 rounded-2xl 
                  shadow-sm hover:shadow-md transition 
                  dark:border-gray-700 dark:bg-gray-800`}
    >
      {image && (
        <div className={`flex-shrink-0 w-full ${imageClass} h-full flex items-center justify-center p-2`}>
          <Image
            className={`h-full w-auto rounded-t-2xl md:rounded-s-2xl md:rounded-none object-${imageFit}`}
            src={image}
            alt={title}
            width={imageWidth}
            height={imageHeight}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col justify-between p-6 leading-normal w-full">
        <h5
          className={`${sizeClasses[titleSize]} tracking-tight text-gray-900 dark:text-white`}
        >
          {title}
        </h5>

        {time && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{time}</p>
        )}

        <p className="mb-3 text-sm font-normal text-gray-700 dark:text-gray-400 line-clamp-3">
          {description}
        </p>
      </div>
    </a>
  );
}
