"use client";

import { useState } from "react";
import Button from "@/components/Button"; // your styled button

type FilterWidgetProps = {
  children: React.ReactNode;
  filters: { label: string;}[];
  defaultFilter?: string;
};

export default function FilterWidget({children, filters, defaultFilter }: FilterWidgetProps) {
  const [active, setActive] = useState(defaultFilter || filters[0].label);

  return (
    <div className="space-y-6">
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-3">
        {filters.map((filter) => (
          <Button
            key={filter.label}
            size={"xs"}
            variant={active === filter.label ? "solid" : "outline"}
            onClick={() => setActive(filter.label)}
          >
            {filter.label}
          </Button>
        ))}
      </div>
      {/* childwidget */}
      {children}
    </div>
  );
}
