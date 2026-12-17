# Portofolio Ir. Zuhri Halim, S.Kom., M.Kom.

Situs portofolio dosen berbasis Next.js (App Router, TypeScript).

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
```

## Struktur singkat

- `src/app` — halaman: beranda, Rekam Jejak (`/mata-kuliah`), Publikasi (`/publikasi`)
- `src/data` — data CV (`cv.json`, `doclabels.json`, `extras.ts`, `desc.ts`)
- `public/images/kegiatan` — foto dokumentasi kegiatan; foto yang ditaruh di folder ini tampil otomatis di galeri beranda
- `public/images/logos` — logo organisasi dan penerbit sertifikat

## Memperbarui isi

- Tambah foto kegiatan: taruh berkas `.jpg/.png/.webp` di `public/images/kegiatan/` (nama berkas menjadi keterangan foto).
- Hapus data lokasi (EXIF/GPS) dari foto sebelum dipublikasikan.
- Berkas `*.xlsx` (data pribadi) diabaikan git dan tidak boleh di-commit.
