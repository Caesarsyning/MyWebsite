"use client";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/data/layout";

export default function Navbar({ name }: { name: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main" className="w-full max-w-6xl bg-white dark:bg-gray-800 shadow-md rounded-xl px-6 py-4">
      <div className="flex flex-wrap items-center justify-between">
        <Link href="/" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-gray-900 dark:text-white">
          {name}
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg 
          md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 
          dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <div
          className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`}
          id="navbar-default"
        >
          <ul className="flex flex-col md:flex-row md:space-x-8 font-medium mt-4 md:mt-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-3 rounded md:p-0 text-gray-900 dark:text-white hover:text-blue-600 md:hover:text-blue-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
