import type { Metadata } from "next";
import { publications, profile } from "@/data/cv";

export const metadata: Metadata = { title: "Publikasi" };

export default function Pubs() {
  const sorted = [...publications].sort((a, b) => Number(b.meta) - Number(a.meta));
  return (
    <>
      <h1>Publikasi</h1>
      <p className="note">
        Daftar publikasi ilmiah, diurutkan dari yang terbaru. Setiap judul tertaut ke halaman publikasinya di Google Scholar.
        Profil lengkap: <a href={profile.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
      </p>
      <table className="pubs">
        <thead><tr><th>Tahun</th><th>Judul</th></tr></thead>
        <tbody>
          {sorted.map((p, i) => (
            <tr key={i}>
              <td>{p.meta}</td>
              <td><a href={p.links[0]} target="_blank" rel="noopener noreferrer">{p.title}</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
