import Image from "next/image";
import Grid from "./Grid";

type GalleryProps = {
  images: string[];
  cols?: number;
  gap?: number;
};

export default function Gallery({ images, cols = 2, gap = 4 }: GalleryProps) {
  return (
    <Grid cols={cols} gap={gap}>
      {images.map((src, index) => (
        <div key={index}>
          <Image
            className="h-auto max-w-full rounded-lg"
            src={src}
            alt={`Gallery image ${index + 1}`}
            width={400}
            height={400}
          />
        </div>
      ))}
    </Grid>
  );
}
