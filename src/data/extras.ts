// Tambahan tampilan (bukan data CV).
// - doclabels.json: nama file asli tiap dokumen di Google Drive (null = tautan rusak/404)
// - labelOverride: nama yang lebih rapi setelah isi dokumennya dibuka dan dicek
// - docLogos: logo penerbit dokumen (nama file di public/images/logos, tanpa ekstensi)
import labels from "./doclabels.json";

const L = labels as Record<string, string | null>;

const labelOverride: Record<string, string> = {
  "1ugpXvnUcV-FvLuEIPmEMRZnt22mDt_Ez": "Sertifikat MTA Networking Fundamentals (2020)",
  "1gSAaM4ACofjiJ0-8hLDSBwblNWGAbcTq": "Sertifikat MTA HTML5 Application Development Fundamentals (2020)",
  "151oHxpTh5Hcg06_wN1av1t8FEF7qtINv": "Sertifikat Microsoft Azure AI Fundamentals AI-900 (2024)",
  "1TUTdeCVDhtbxWjcWh7J0VQm8UUlgxTry": "SK Mengajar TIK, SMP Negeri 3 Sokaraja (2010/2011)",
  "1OCNjnyjG4rDJO1II5u8f2wDXJfe-4gwv": "SK Mengajar TIK, SMP Negeri 3 Sokaraja (2010/2011)",
};

const ids = (slug: string, list: string[]) => list.map((i) => [i, slug] as const);

export const docLogos: Record<string, string> = Object.fromEntries([
  ...ids("microsoft", ["1ugpXvnUcV-FvLuEIPmEMRZnt22mDt_Ez", "1gSAaM4ACofjiJ0-8hLDSBwblNWGAbcTq", "151oHxpTh5Hcg06_wN1av1t8FEF7qtINv"]),
  ...ids("banyumas", ["1TUTdeCVDhtbxWjcWh7J0VQm8UUlgxTry", "1OCNjnyjG4rDJO1II5u8f2wDXJfe-4gwv"]),
  ...ids("iaeng", ["1TszTWkAxREXMIjm1I5KuDUT8Yn6Oitny"]),
  ...ids("adi", ["116cWJajBN2N_LJ1i6KEIathAP6Z_-ULa"]),
  ...ids("fkdp", ["1taNign6UEqPLBqmQxgpRaaE_G_OQitkh"]),
  // Dokumen dari / tentang UHAMKA (nama file atau judul butir di CV menyebut UHAMKA, SK Dosen/Kepala Lab/Dekan)
  ...ids("uhamka", [
    "14_EvDZ3uYponVL2VRlLtGHUK8m3OaaaH", "1NaIkjfl1k-jRO8VkFagwSZSnXIV-X5Eh",
    "1P4I1UUQmT3OFWIsnOD0PkAPvFx_-mHIN", "1PrALrFdB7BQS8udcUTo5fv-kAsYc-7dB",
    "1SDMmEXboXGt00jFPryUQQm2KGmV4wR-L", "1Yi7c1M2YwnQYwiiRbCynATVPXzkOfMN2",
    "1jgmCw2jSI8oPdhOOPWkkjmC3uOPJmA--", "1pgToZC6chZvZcGD2HYs5IrTRqEZGgO2Q",
    "1cXYYgElok8UypIVkBkpwFO2GdNx9O8hg", "1Q5JS-pb6OsCefRSz6WyVU_NWG_Pfrt_p",
    "1OJbzwpFZYXGvsDhEdIqdbf1VU_qvlT8N", "15aPDTfJHp4cUeZ7YV9TyAaPCWgA0lM5q",
    "1L7bthKD76clOWRPYE1tKzTy4cz3Wth_Z", "1NxwbUrFGUVE0LrYVC5TVoMKrpTcZMtj9",
    "1qxoD6ABTdgWWsvS7oYrzyeplfie27NHu", "1atw0yQHZYE8hFtm1XYLw4QVMs3kFsykw",
    "1XVvzr77_uEGkc-t3DHeHMhZnOcizb-do",
  ]),
]);

// Judul butir -> logo besar di samping butir (bagian 1C)
export const itemLogos: Record<string, string> = {
  "Sertifikat Ahli Profesi": "microsoft",
  "Surat Keterangan Kerja": "banyumas",
};

export type DocInfo = { label: string; broken: boolean; logo?: string };

export function docInfo(url: string): DocInfo {
  if (url.includes("youtube.com")) return { label: "Video di YouTube", broken: false };
  if (url.includes("scholar.google")) return { label: "Halaman di Google Scholar", broken: false };
  if (url.includes("pddikti")) return { label: "Data mahasiswa di PDDikti", broken: false };
  const id = url.match(/\/d\/([^/]+)/)?.[1];
  if (id && id in L) {
    if (L[id] === null) return { label: "", broken: true };
    return { label: labelOverride[id] ?? (L[id] as string), broken: false, logo: docLogos[id] };
  }
  return { label: "Dokumen", broken: false };
}
