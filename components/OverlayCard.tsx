import Image from "next/image";

type OverlayCardProps = {
  title: string;
  description: string;
  image: string;
  link?: string;
};

export default function OverlayCard({
  title,
  description,
  image,
  link = "#",
}: OverlayCardProps) {
  return (
    <a
      href={link}
      className="block group relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
    >
      {/* Image (Rectangle Shape) */}
      <Image
        src={image}
        alt={title}
        width={800}
        height={450}
        className="object-cover w-full h-56 group-hover:scale-105 transition-transform duration-300"
      />

      {/* Half Overlay (bottom only) */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/2
                   bg-gradient-to-t from-gray-900/90 to-transparent
                   opacity-0 group-hover:opacity-100
                   transition-opacity duration-300
                   flex flex-col justify-end p-4"
      >
        <h5 className="text-lg font-bold text-white">{title}</h5>
        <p className="text-sm text-gray-200">{description}</p>
      </div>
    </a>
  );
}
