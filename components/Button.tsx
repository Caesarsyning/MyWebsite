import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "solid" | "outline" | "gradient" | "gradient-outline" | "pill" | "badge";
  size?: "xs" | "sm" | "md" | "lg";
  gradient?:
    | "purple-blue"
    | "cyan-blue"
    | "green-blue"
    | "purple-pink"
    | "pink-orange"
    | "teal-lime"
    | "red-yellow";
  onClick?: () => void;
};

const sizeMap: Record<string, string> = {
  xs: "px-2 py-1 text-xs",
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export default function Button({
  children,
  size = "md",
  variant = "solid",
  gradient = "purple-blue",
  onClick,
}: ButtonProps) {
  const base =
    `${sizeMap[size]} text-sm font-medium focus:outline-none focus:ring-4 transition-all duration-200 w-full`;

  const gradientMap: Record<string, string> = {
    "purple-blue": "from-purple-600 to-blue-500",
    "cyan-blue": "from-cyan-500 to-blue-500",
    "green-blue": "from-green-400 to-blue-600",
    "purple-pink": "from-purple-500 to-pink-500",
    "pink-orange": "from-pink-500 to-orange-400",
    "teal-lime": "from-teal-300 to-lime-300",
    "red-yellow": "from-red-200 via-red-300 to-yellow-200",
  };

  // ✅ Badge style
if (variant === "badge") {
  return (
    <span
      className={`${base} text-center inline-block bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded-full px-3 py-1 text-sm`}
    >
      {children}
    </span>
  );
}


  // ✅ Solid style
  if (variant === "solid") {
    return (
      <button
        onClick={onClick}
        className={`${base} text-white bg-blue-600 hover:bg-blue-700 focus:ring-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800 rounded-lg px-5 py-2.5`}
      >
        {children}
      </button>
    );
  }

  // ✅ Outline style
  if (variant === "outline") {
    return (
      <button
        onClick={onClick}
        className={`${base} text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white dark:text-blue-400 dark:border-blue-400 dark:hover:bg-blue-500 dark:hover:text-white rounded-lg px-5 py-2.5`}
      >
        {children}
      </button>
    );
  }

  // ✅ Pill style
  if (variant === "pill") {
    return (
      <button
        onClick={onClick}
        className={`${base} text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white dark:text-blue-400 dark:border-blue-400 dark:hover:bg-blue-500 dark:hover:text-white rounded-full px-5 py-2.5`}
      >
        {children}
      </button>
    );
  }

  // ✅ Gradient styles
  if (variant === "gradient") {
    return (
      <button
        onClick={onClick}
        className={`${base} text-white bg-gradient-to-r ${gradientMap[gradient]} hover:opacity-90 active:scale-95 rounded-lg px-5 py-2.5`}
      >
        {children}
      </button>
    );
  }

  // ✅ Gradient Outline styles
  if (variant === "gradient-outline") {
    return (
      <button
        onClick={onClick}
        className={`${base} relative inline-flex items-center justify-center p-0.5 overflow-hidden text-gray-900 rounded-lg group bg-gradient-to-br ${gradientMap[gradient]} dark:text-white`}
      >
        <span className="relative px-5 py-2.5 transition-all ease-in duration-150 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
          {children}
        </span>
      </button>
    );
  }

  return null;
}
