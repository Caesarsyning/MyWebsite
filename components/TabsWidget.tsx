// components/TabsWidget.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";

type Tab = {
  label: string;
  slug?: string;
  content: ReactNode;
  icon?: ReactNode;
};

type TabsWidgetProps = {
  tabs: Tab[];
  defaultTab?: string;
  queryParam?: string;
};

export default function TabsWidget({ tabs, defaultTab, queryParam }: TabsWidgetProps) {
  const firstTab = defaultTab ?? tabs[0]?.label;
  const [active, setActive] = useState(firstTab);

  useEffect(() => {
    if (!queryParam) return;

    const selectFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get(queryParam);
      setActive(tabs.find((tab) => tab.slug === slug)?.label ?? firstTab);
    };

    selectFromUrl();
    window.addEventListener("popstate", selectFromUrl);
    return () => window.removeEventListener("popstate", selectFromUrl);
  }, [tabs, queryParam, firstTab]);

  function selectTab(tab: Tab) {
    setActive(tab.label);
    if (queryParam && tab.slug) {
      const url = new URL(window.location.href);
      url.searchParams.set(queryParam, tab.slug);
      window.history.replaceState(window.history.state, "", url);
    }
  }

  return (
    <div>
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400">
          {tabs.map((tab) => (
            <li key={tab.label} className="me-2">
              <button
                onClick={() => selectTab(tab)}
                className={`inline-flex items-center gap-2 justify-center p-4 border-b-2 rounded-t-lg group transition-colors duration-200 ${
                  active === tab.label
                    ? "text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500"
                    : "border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                }`}
              >
                {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px] transition-all duration-300">
        {tabs.find((t) => t.label === active)?.content}
      </div>
    </div>
  );
}
