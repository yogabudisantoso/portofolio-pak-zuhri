import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import { profile } from "@/data/cv";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-main", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Ir. Zuhri Halim, S.Kom., M.Kom.", template: "%s — Zuhri Halim" },
  description: "Curriculum Vitae Zuhri Halim, Dosen Program Studi Teknik Informatika, Universitas Muhammadiyah Prof. Dr. Hamka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={font.variable}>
      <body>
        <header className="header">
          <div className="wrap head-in">
            <Link href="/" className="brand"><span className="logo">ZH</span>Zuhri Halim</Link>
            <Nav />
            <a className="btn primary sm" href="/#kontak">Kontak Saya</a>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="footer">
          <div className="wrap foot">
            <span><b>{profile.fullName}</b> — Dosen Program Studi Teknik Informatika, UHAMKA</span>
            <span>© {new Date().getFullYear()} · Profil Akademik</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
