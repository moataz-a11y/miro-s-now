"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/status", label: "Status" },
  { href: "/admin", label: "Approvals" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
        <span className="text-lg font-semibold text-gray-900">
          Territory Manager Portal
        </span>
        <nav className="flex gap-1 sm:gap-2">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-[var(--color-accent)]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
