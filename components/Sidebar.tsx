type SidebarItem = {
  label: string;
  href: string;
  icon?: React.ReactNode; // optional: you can pass Lucide icons or emojis
};

type SidebarProps = {
  title: string;
  description?: string;
  items: SidebarItem[];
};

export default function Sidebar({ title, description, items }: SidebarProps) {
  return (
    <aside className="w-full md:w-64 shrink-0">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-2">{title}</h1>

      {/* Description */}
      {description && (
        <p className="text-gray-600 dark:text-gray-400 mb-6">{description}</p>
      )}

      {/* Links */}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
            >
              {item.icon && <span className="text-lg">{item.icon}</span>}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
