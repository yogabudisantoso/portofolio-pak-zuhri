"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Beranda" },
  { href: "/mata-kuliah", label: "Rekam Jejak" },
  { href: "/publikasi", label: "Publikasi" },
];

export default function Nav() {
  const p = usePathname();
  return (
    <nav className="nav" aria-label="Utama">
      {items.map((i) => {
        const active = i.href === "/" ? p === "/" : p.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} aria-current={active ? "page" : undefined}>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
