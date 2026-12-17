// Data profil bersumber dari "1. CV RPL PPI UMS - Zuhri Halim ok.xlsx"
// Data CV (cv.json) dihasilkan langsung dari Excel, tanpa penyuntingan teks.
import raw from "./cv.json";

export type Item = { title: string; meta: string | null; links: string[] };
export type Sub = { heading: string | null; items: Item[] };
export type Block = { code: string; title: string; subs: Sub[] };
export type Group = { title: string; blocks: Block[] };

export const groups = raw.groups as Group[];
export const publications = raw.publications as Item[];

export const profile = {
  name: "Zuhri Halim",
  fullName: "Ir. Zuhri Halim, S.Kom., M.Kom.",
  degree: "Ir., S.Kom., M.Kom.",
  title: "Dosen Program Studi Teknik Informatika",
  faculty: "Fakultas Teknologi Industri dan Informatika",
  university: "Universitas Muhammadiyah Prof. Dr. Hamka",
  nim: "D800245022",
  s1: "Teknik Informatika",
  gender: "Pria",
  birth: "Banyumas, 13 Februari 1986",
  status: "Menikah",
  religion: "Islam",
  field: "Teknik Informatika",
  email: "zuhri@uhamka.ac.id",
  phone: "081327345555",
  phoneIntl: "6281327345555",
  homePhone: "-",
  address: {
    street: "Kristal Garden Residence RT 006/004",
    village: "Ciriung",
    district: "Cibinong",
    city: "Bogor",
    postal: "16918",
  },
  scholar: "https://scholar.google.com/citations?user=3B16auEAAAAJ&hl=en",
};

export function slug(code: string) {
  return `bagian-${code.toLowerCase()}`;
}

