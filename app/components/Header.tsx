// components/Header.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const path = usePathname();
  const nav = [
    { href: "/", label: "Home" },
    { href: "/create", label: "Create Event" },
    { href: "/my-events", label: "My Events" }
  ];
  return (
    <header className="bg-white shadow">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">Event Manager</Link>
        <nav className="flex gap-4">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`px-3 py-1 rounded ${path === n.href ? "bg-slate-100" : "hover:bg-slate-50"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
