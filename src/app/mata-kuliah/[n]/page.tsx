import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { groups } from "@/data/cv";
import { groupDesc, blockDesc } from "@/data/desc";
import ItemList from "@/components/ItemList";

export function generateStaticParams() {
  return groups.map((_, i) => ({ n: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const g = groups[Number(n) - 1];
  return { title: g ? `${n}. ${g.title}` : "Tidak ditemukan" };
}

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const i = Number(n) - 1;
  const g = groups[i];
  if (!g) notFound();
  const prev = groups[i - 1];
  const next = groups[i + 1];
  return (
    <>
      <p className="crumb"><Link href="/mata-kuliah">Rekam Jejak</Link> / Mata Kuliah {n}</p>
      <h1>{n}. {g.title}</h1>
      <p className="note">{groupDesc[i]}</p>

      <nav className="contents" aria-label="Daftar bagian">
        <b>Bagian di halaman ini</b>
        <ul className="plain">
          {g.blocks.map((b) => (
            <li key={b.code}><a href={`#${b.code.toLowerCase()}`}>{b.code} {b.title}</a></li>
          ))}
        </ul>
      </nav>

      {g.blocks.map((b) => {
        const total = b.subs.reduce((t, s) => t + s.items.length, 0);
        return (
          <section key={b.code} id={b.code.toLowerCase()} className="block">
            <h2>{b.code}. {b.title}</h2>
            <p className="note">
              {blockDesc[b.code]} Terdapat {total} butir.
            </p>
            {b.subs.map((s, k) => (
              <div key={k}>
                {s.heading && <h3>{s.heading}</h3>}
                <ItemList items={s.items} org={b.code === "1A" || b.code === "1C"} />
              </div>
            ))}
          </section>
        );
      })}

      <nav className="pager" aria-label="Halaman lain">
        <span>{prev && <Link href={`/mata-kuliah/${i}`}>← {i}. {prev.title}</Link>}</span>
        <span>{next ? <Link href={`/mata-kuliah/${i + 2}`}>{i + 2}. {next.title} →</Link> : <Link href="/publikasi">Publikasi →</Link>}</span>
      </nav>
    </>
  );
}
