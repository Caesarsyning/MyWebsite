import Link from "next/link";
import { navItems } from "@/data/layout";
export default function Footer() {
  return (
    <footer className="mt-12">
      {/* Top Row: nav + copyright */}
      <div className="flex flex-col items-center py-6 px-8 text-sm text-gray-600 dark:text-gray-400 space-y-3">
  {/* Nav links centered */}
  <nav className="flex flex-wrap justify-center space-x-6 text-center">
    {navItems.map((item) => (
      <Link
        key={item.label}
        href={item.href}
        className="hover:text-blue-600 dark:hover:text-blue-400 transition"
      >
        {item.label}
      </Link>
    ))}
  </nav>

  {/* Copyright centered */}
  <p className="text-xs text-center">
    &copy; {new Date().getFullYear()} Caesar Ning. All rights reserved.
  </p>
</div>


      {/* Colored bar */}
      <div className="flex h-2 w-full">
        <div className="flex-1 bg-red-500"></div>
        <div className="flex-1 bg-orange-400"></div>
        <div className="flex-1 bg-gray-300 dark:bg-gray-700"></div>
        <div className="flex-1 bg-blue-600"></div>
      </div>
    </footer>
  );
}
