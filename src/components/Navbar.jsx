"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const mainNav = [
    { label: "Start", href: "/" },
    { label: "Produkte", href: "/#produkte" },
    { label: "Über uns", href: "/about" },
    { label: "Kontakt", href: "/contact" },
  ];

  return (
    <nav className="bg-yellow-100 p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-yellow-800">Honigwelt</h1>
        <ul className="flex flex-wrap gap-4">
          {mainNav.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-yellow-900 hover:underline ${
                  pathname === href ? "font-semibold underline underline-offset-4" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
