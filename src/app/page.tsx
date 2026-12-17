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
        return { src: `/images/kegiatan/${encodeURIComponent(f)}`, caption: raw.replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\b(Qr|Ftii)\b/g, (w) => w.toUpperCase()) };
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
      <span className="eyebrow">Dokumentasi</span>
      <h2>Dokumentasi Kegiatan</h2>
      <p className="note">Cuplikan kegiatan saya, termasuk pengabdian kepada masyarakat di Desa Ciaruteun, Bogor.</p>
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
      <span className="eyebrow">Publikasi</span>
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

const GROUP_ICONS = [
  "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
  "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z",
  "M12 2 4 5v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V5l-8-3zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z",
  "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z",
  "M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
  "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
];

function CardIcon({ d }: { d: string }) {
  return (
    <span className="num" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
    </span>
  );
}

export default function Home() {
  return (
    <div className="home">
      <div className="band hero-band"><div className="band-in">
      <section className="hero2">
        <div className="hero2-text">
          <span className="eyebrow">Dosen Teknik Informatika · UHAMKA</span>
          <h1>Ir. Zuhri Halim, <span>S.Kom., M.Kom.</span></h1>
          <div className="pills">
            <span>Data Mining</span>
            <span>Sistem Informasi</span>
            <span>Rekayasa Bisnis</span>
          </div>
          <p className="lead2">
            Saya dosen <Ext href="https://ft.uhamka.ac.id/prodi/informatika/">Program Studi Teknik Informatika</Ext>, di{" "}
            <Ext href="https://ft.uhamka.ac.id/">{profile.faculty}</Ext>,{" "}
            <Ext href="https://uhamka.ac.id/">{profile.university} (UHAMKA)</Ext>.
          </p>
          <div className="cta">
            <Link className="btn primary" href="/mata-kuliah">Lihat Rekam Jejak</Link>
            <a className="btn" href="#kontak">Hubungi Saya</a>
          </div>
        </div>
        <aside className="pcard">
          <Image className="pphoto" src="/images/foto-pak-zuhri.png" alt={profile.fullName} width={582} height={792} priority sizes="200px" />
          <strong>{profile.fullName}</strong>
          <span className="m">Dosen Teknik Informatika</span>
          <dl>
            <div><dt>Status</dt><dd>Dosen Tetap</dd></div>
            <div><dt>Universitas</dt><dd>UHAMKA</dd></div>
            <div><dt>Prodi</dt><dd>Teknik Informatika</dd></div>
            <div><dt>Keanggotaan</dt><dd>IAENG · ADI · FKDP</dd></div>
          </dl>
        </aside>
      </section>

      <LogoCloud />
      </div></div>

      <div className="band "><div className="band-in">
      <section className="sec" id="tentang">
        <span className="eyebrow">Tentang</span>
        <h2>Mengajar, meneliti, dan mengabdi</h2>
        <div className="about-grid"><div className="about">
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
            <Link href="/publikasi">Publikasi</Link>, dan <Ext href={profile.scholar}>Google Scholar</Ext>.
          </p>
          <div className="iconrow">
            <IconLink href="/mata-kuliah" d={ICON.doc}>Curriculum Vitae</IconLink>
            <IconLink href="/publikasi" d={ICON.book}>Publikasi</IconLink>
            <IconLink href={profile.scholar} d={ICON.cap} ext>Google Scholar</IconLink>
            <IconLink href={`https://wa.me/${profile.phoneIntl}`} d={ICON.chat} ext>WhatsApp</IconLink>
          </div>
        </div>
        <aside className="pcard2">
          <strong>Profil Singkat</strong>
          <dl>
            <div><dt>Gelar</dt><dd>Ir., S.Kom., M.Kom.</dd></div>
            <div><dt>Status</dt><dd>Dosen Tetap</dd></div>
            <div><dt>Program Studi</dt><dd>Teknik Informatika</dd></div>
            <div><dt>Fakultas</dt><dd>Teknologi Industri dan Informatika</dd></div>
            <div><dt>Universitas</dt><dd>UHAMKA</dd></div>
            <div><dt>Keanggotaan</dt><dd>IAENG, ADI, FKDP</dd></div>
          </dl>
        </aside>
        </div>
      </section>
      </div></div>

      <div className="band alt"><div className="band-in">
      <section className="sec" id="pendidikan">
        <span className="eyebrow">Pendidikan</span>
        <h2>Riwayat pendidikan formal</h2>
        <div className="edu">
          <div className="ecard">
            <span className="deg">M.Kom.</span>
            <strong>Magister Komputer</strong>
            <span className="m">S2 Teknik Informatika</span>
            <span className="m">STMIK Eresha</span>
          </div>
          <div className="ecard">
            <span className="deg">S.Kom.</span>
            <strong>Sarjana Komputer</strong>
            <span className="m">S1 Program Studi Teknik Informatika</span>
            <span className="m">STMIK Tasikmalaya · 2009</span>
          </div>
          <div className="ecard hl">
            <span className="deg">Ir.</span>
            <strong>Program Profesi Insinyur (PPI)</strong>
            <span className="m">Universitas Muhammadiyah Surakarta (UMS)</span>
            <span className="links">
              <Ext href="https://ppi.ums.ac.id/">ppi.ums.ac.id</Ext>
              <Ext href="https://www.ums.ac.id/">ums.ac.id</Ext>
            </span>
          </div>
        </div>
      </section>
      </div></div>

      <div className="band "><div className="band-in">
      <section className="sec" id="rekam-jejak">
        <span className="eyebrow">Rekam Jejak</span>
        <h2>Rekam Jejak Profesional</h2>
        <p className="note">
          Pengalaman, karya, dan kegiatan saya dikelompokkan menjadi enam bidang. Pilih salah satu untuk melihat
          rinciannya beserta dokumen buktinya.
        </p>
        <ul className="cards">
          {groups.map((g, i) => (
            <li key={g.title}>
              <Link href={`/mata-kuliah/${i + 1}`}>
                <CardIcon d={GROUP_ICONS[i] ?? ICON.doc} />
                <strong>{g.title}</strong>
                <span className="m">{groupDesc[i]}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/publikasi">
              <CardIcon d={ICON.book} />
              <strong>Publikasi</strong>
              <span className="m">Daftar {publications.length} publikasi ilmiah beserta tahun dan tautan ke Google Scholar.</span>
            </Link>
          </li>
        </ul>
      </section>
      </div></div>

      <div className="band alt"><div className="band-in">
      <Gallery />
      </div></div>

      <div className="band"><div className="band-in">
      <Articles />
      </div></div>

      <div className="band alt"><div className="band-in">
      <section id="kontak" className="contact">
        <div className="contact-text">
          <span className="eyebrow">Kontak</span>
          <h2>Mari terhubung</h2>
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
      </div></div>
    </div>
  );
}
