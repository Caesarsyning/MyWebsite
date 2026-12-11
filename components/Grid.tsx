import { ReactNode } from "react";

type GridProps = {
  children: ReactNode;
  cols?: number;
  gap?: number;
};

const colClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",   // 1 col on mobile, 2 on small screens+
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
};

const gapClasses: Record<number, string> = {
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
};

export default function Grid({ children, cols = 2, gap = 6 }: GridProps) {
  return (
    <div
      className={`grid ${colClasses[cols]} ${gapClasses[gap]} justify-items-center px-4 sm:px-6 lg:px-8`}
    >
      {children}
    </div>
  );
}

