import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import { profile } from "@/data/cv";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ir. Zuhri Halim, S.Kom., M.Kom.", template: "%s — Zuhri Halim" },
  description: "Curriculum Vitae Zuhri Halim, Dosen Program Studi Teknik Informatika, Universitas Muhammadiyah Prof. Dr. Hamka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <header className="header">
          <div className="wrap head-in">
            <Link href="/" className="brand"><span className="logo">ZH</span>{profile.fullName}</Link>
            <Nav />
            <a className="btn primary sm" href="/#kontak">Kontak Saya</a>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="footer">
          <div className="wrap">© {new Date().getFullYear()} {profile.fullName}</div>
        </footer>
      </body>
    </html>
  );
}
