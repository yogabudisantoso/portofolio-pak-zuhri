import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { profile, groups, publications } from "@/data/cv";
import { groupDesc } from "@/data/desc";

const ADDRESS = "KRISTAL A5/2, Jl. Kelurahan Desa, RT./RW/RW.006/004, CIRIUNG, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16918";
const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const ICON = {
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v1.5H8V13zm0 3h8v1.5H8V16z",
  book: "M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12V2zM8 5h8v2H8V5z",
  cap: "M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z",
  chat: "M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",
  mail: "M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5L12 11.6 19.8 6H4.2zM20 7.9l-8 5.7-8-5.7V18h16V7.9z",
  phone: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1l-2.25 2.2z",
};

function IconLink({ href, d, children, ext, plain }: { href: string; d: string; children: React.ReactNode; ext?: boolean; plain?: boolean }) {
  const icon = (
    <span className="ic">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
    </span>
  );
  const props = ext ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const cls = plain ? "il plain" : "il";
  return ext || href.startsWith("mailto") || href.startsWith("tel") ? (
    <a href={href} className={cls} {...props}>{icon}<span className="lb">{children}</span></a>
  ) : (
    <Link href={href} className={cls}>{icon}<span className="lb">{children}</span></Link>
  );
}

const PARTNERS: { name: string; logo: string; href?: string }[] = [
  { name: "UHAMKA", logo: "/images/logos/uhamka.png", href: "https://uhamka.ac.id/" },
  { name: "IAENG", logo: "/images/logos/iaeng.jpg", href: "https://www.iaeng.org/" },
  { name: "Asosiasi Dosen Indonesia", logo: "/images/logos/adi.png", href: "https://www.asosiasidosenindonesia.id/" },
  { name: "FKDP", logo: "/images/logos/fkdp.png", href: "https://fkdp.or.id/" },
  { name: "Microsoft", logo: "/images/logos/microsoft.svg", href: "https://learn.microsoft.com/credentials/" },
  { name: "Pemerintah Kabupaten Banyumas", logo: "/images/logos/banyumas.png" },
];

function LogoCloud() {
  const row = [...PARTNERS, ...PARTNERS, ...PARTNERS];
  return (
    <section className="logos" aria-label="Affiliated with & Certified by">
      <h2>Affiliated with &amp; Certified by</h2>
      <div className="marquee">
        <div className="track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1}>
              {row.map((p, i) => {
                const inner = (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt={k === 0 ? p.name : ""} height={48} />
                    <span>{p.name}</span>
                  </>
                );
                return (
                  <li key={i}>
                    {p.href ? (
                      <a href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={k === 1 ? -1 : undefined}>{inner}</a>
                    ) : (
                      <div className="lg">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function activityPhotos() {
  try {
    const dir = path.join(process.cwd(), "public", "images", "kegiatan");
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => {
        const raw = f.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]+/, "").replace(/[-_]+/g, " ").trim();
        return { src: `/images/kegiatan/${encodeURIComponent(f)}`, caption: raw.replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bQr\b/g, "QR") };
      });
  } catch {
    return [];
  }
}

function Gallery() {
  const photos = activityPhotos();
  if (photos.length === 0) return null;
  return (
    <section className="gallery">
      <h2>Dokumentasi Kegiatan</h2>
      <p className="note">Cuplikan kegiatan pengabdian kepada masyarakat di Desa Ciaruteun, Bogor.</p>
      <ul className="bento" data-n={photos.length}>
        {photos.map((p, i) => (
          <li key={p.src} className={`b${i % 8}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.caption} loading="lazy" />
            <span>{p.caption}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Articles() {
  const sorted = [...publications].sort((a, b) => Number(b.meta) - Number(a.meta));
  if (sorted.length === 0) return null;
  const [top, ...rest] = sorted;
  const cards = [
    ...rest.slice(0, 5).map((x) => ({ tag: x.meta ?? "", title: x.title, href: x.links[0], more: "Baca →" })),
    {
      tag: "Berita · bantenraya.co",
      title: "PKM Dosen Uhamka Kenalkan Karang Taruna Desa Ciaruteun Ilir Aplikasi Tanaman Lokal",
      href: drive("1X3GmKrFiwxdrBM115oAM7-pdBcHzf8mM"),
      more: "Baca beritanya →",
    },
  ];
  return (
    <section className="articles">
      <h2>Publikasi Ilmiah</h2>
      <p className="note">Publikasi ilmiah yang saya tulis, ditambah satu berita tentang kegiatan saya. Publikasi ilmiah tertaut ke Google Scholar.</p>
      <a className="feat" href={top.links[0]} target="_blank" rel="noopener noreferrer">
        <span className="tag">Terbaru · {top.meta}</span>
        <strong>{top.title}</strong>
        <span className="more">Baca di Google Scholar →</span>
      </a>
      <ul className="posts">
        {cards.map((a, i) => (
          <li key={i}>
            <a href={a.href} target="_blank" rel="noopener noreferrer">
              <span className="tag">{a.tag}</span>
              <strong>{a.title}</strong>
              <span className="more">{a.more}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="all"><Link href="/publikasi">Lihat semua {publications.length} publikasi →</Link></p>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="intro">
        <div className="hero-text">
          <h1>{profile.fullName}</h1>
          <p>
            Saya dosen <Ext href="https://ft.uhamka.ac.id/prodi/informatika/">Program Studi Teknik Informatika</Ext>, di{" "}
            <Ext href="https://ft.uhamka.ac.id/">{profile.faculty}</Ext>,{" "}
            <Ext href="https://uhamka.ac.id/">{profile.university} (UHAMKA)</Ext>.
          </p>
          <p>
            Gelar saya <b>Ir.</b> dari <Ext href="https://ppi.ums.ac.id/">Program Profesi Insinyur (PPI)</Ext>, di{" "}
            <Ext href="https://www.ums.ac.id/">Universitas Muhammadiyah Surakarta (UMS)</Ext>.{" "}
            <b>M.Kom.</b> dari S2 Teknik Informatika, STMIK Eresha, dan <b>S.Kom.</b> dari S1 Program Studi Teknik
            Informatika, STMIK Tasikmalaya (2009).
          </p>
          <p>
            Saya anggota organisasi profesi <Ext href="https://www.iaeng.org/">IAENG</Ext> (sejak 2024),{" "}
            <Ext href="https://www.asosiasidosenindonesia.id/">ADI</Ext> (sejak 2018), dan{" "}
            <Ext href="https://fkdp.or.id/">FKDP</Ext> (sejak 2024).
          </p>
          <p>
            Karya saya meliputi <Link href="/publikasi">Publikasi Ilmiah</Link> tentang deteksi phishing dengan SVM,
            analisis sentimen, sistem informasi berbasis web dan mobile, business intelligence, serta machine learning
            untuk deteksi intrusi jaringan. Saya juga menulis buku{" "}
            <Ext href={drive("1EH0c--I3kWg_00v_gjU_Sp6egIF1otdA")}>Pengantar Big Data</Ext> dan memiliki{" "}
            <Link href="/mata-kuliah/4#4e">Hak Cipta</Link> atas beberapa sistem informasi.
          </p>
          <p>
            Di luar kampus, saya terlibat dalam <Link href="/mata-kuliah/5#5c">Pengabdian Kepada Masyarakat</Link>, antara
            lain Hibah Dikti tentang literasi digital di Desa Ciaruteun, Bogor (
            <Ext href="https://www.youtube.com/watch?v=cNMLldXhlJU">Video</Ext>) dan Program Kemitraan Masyarakat untuk
            web promosi Home Stay Setu Babakan.
          </p>
          <p>
            Untuk info lebih lanjut, silakan lihat <Link href="/mata-kuliah">CV</Link>,{" "}
            <Link href="/publikasi">Publikasi</Link>, dan{" "}
            <Ext href={profile.scholar}>Google Scholar</Ext>.
          </p>
          <div className="iconrow">
            <IconLink href="/mata-kuliah" d={ICON.doc}>Curriculum Vitae</IconLink>
            <IconLink href="/publikasi" d={ICON.book}>Publikasi</IconLink>
            <IconLink href={profile.scholar} d={ICON.cap} ext>Google Scholar</IconLink>
            <IconLink href={`https://wa.me/${profile.phoneIntl}`} d={ICON.chat} ext>WhatsApp</IconLink>
          </div>
          <div className="iconrow">
            <IconLink href={`mailto:${profile.email}`} d={ICON.mail} plain>{profile.email}</IconLink>
            <span className="sep" aria-hidden="true" />
            <IconLink href={`tel:+${profile.phoneIntl}`} d={ICON.phone} plain>{profile.phone}</IconLink>
          </div>
        </div>
        <Image className="photo" src="/images/foto-pak-zuhri.png" alt={profile.fullName} width={582} height={792} priority sizes="260px" />
      </section>

      <LogoCloud />

      <section>
        <h2>Rekam Jejak Profesional</h2>
        <p className="note">
          Pengalaman, karya, dan kegiatan saya dikelompokkan menjadi enam bidang. Pilih salah satu untuk melihat
          rinciannya beserta dokumen buktinya.
        </p>
        <ul className="toc">
          {groups.map((g, i) => (
            <li key={g.title}>
              <Link href={`/mata-kuliah/${i + 1}`}>{i + 1}. {g.title}</Link>
              <p>{groupDesc[i]}</p>
            </li>
          ))}
          <li>
            <Link href="/publikasi">Publikasi</Link>
            <p>Daftar {publications.length} publikasi ilmiah beserta tahun dan tautan ke Google Scholar.</p>
          </li>
        </ul>
      </section>

      <Gallery />

      <Articles />

      <section id="kontak" className="contact">
        <div className="contact-text">
          <h2>Kontak</h2>
          <p className="lead">Mari terhubung</p>
          <p className="note">
            Untuk kerja sama, undangan pembicara, bimbingan, atau pertanyaan seputar CV ini, silakan hubungi saya lewat
            WhatsApp, email, atau telepon.
          </p>
          <div className="cta">
            <a className="btn primary" href={`https://wa.me/${profile.phoneIntl}`} target="_blank" rel="noopener noreferrer">Hubungi via WhatsApp</a>
            <a className="btn" href={`mailto:${profile.email}`}>Kirim Email</a>
          </div>
          <table className="kv contact-kv">
            <tbody>
              <tr><th>Email</th><td><a href={`mailto:${profile.email}`}>{profile.email}</a></td></tr>
              <tr><th>Telepon</th><td><a href={`tel:+${profile.phoneIntl}`}>{profile.phone}</a></td></tr>
              <tr><th>Alamat</th><td>{ADDRESS}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="contact-map">
          <iframe
            title="Peta lokasi"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer">Buka di Google Maps</a>
        </div>
      </section>
    </>
  );
}
