import type { Metadata } from "next";
import Link from "next/link";
import { groups } from "@/data/cv";
import { groupDesc, blockDesc } from "@/data/desc";

export const metadata: Metadata = { title: "Rekam Jejak Profesional" };

export default function Index() {
  return (
    <>
      <h1>Rekam Jejak Profesional</h1>
      <p className="note">CV disusun dalam enam mata kuliah. Tiap mata kuliah terdiri dari beberapa bagian bertanda huruf (1A, 1B, dan seterusnya).</p>
      {groups.map((g, i) => (
        <section key={g.title} className="gsec">
          <h2><Link href={`/mata-kuliah/${i + 1}`}>{i + 1}. {g.title}</Link></h2>
          <p>{groupDesc[i]}</p>
          <ul className="plain">
            {g.blocks.map((b) => (
              <li key={b.code}>
                <Link href={`/mata-kuliah/${i + 1}#${b.code.toLowerCase()}`}><b>{b.code}</b> {b.title}</Link>
                {blockDesc[b.code] && <span className="m"> — {blockDesc[b.code]}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
