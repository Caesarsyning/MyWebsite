import { ReactNode } from "react";
import Grid from "./Grid"; // import your base Grid

type ButtonGridProps = {
  children: ReactNode;
  cols?: number;
  gap?: number;
  bordered?: boolean;
};

export default function ButtonGrid({
  children,
  cols = 2,
  gap = 4,
  bordered = true,
}: ButtonGridProps) {
  return (
    <Grid cols={cols} gap={gap}>
      {bordered
        ? // Wrap each child in a styled container
          Array.isArray(children)
          ? children.map((child, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 bg-white shadow-sm"
              >
                {child}
              </div>
            ))
          : children
        : children}
    </Grid>
  );
}
