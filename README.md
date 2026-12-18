# CV Beasiswa

Builder CV khusus aplikasi beasiswa (LPDP, DAAD, Chevening, Erasmus, Beasiswa Unggulan, dll). Semua proses di browser — data tidak pernah dikirim ke server.

## Fitur

- **Editor tab**: Data Diri, Pendidikan, Pengalaman, Organisasi, Prestasi, Skill & Bahasa
- **6 template**: Classic (serif formal), Modern (aksen warna), Compact (hemat ruang), Elegant (nama di tengah, garis tipis), Sidebar (kolom samping berwarna), Minimal (tipografi bersih)
- **8 pilihan warna aksen** + skala font
- **Skor Kesiapan Beasiswa (0–100)** dengan 15 kriteria seleksi berkas: kontak, ringkasan 35–80 kata, IPK, pencapaian terukur (angka), kata kerja aksi, frasa lemah, dst. Tiap kriteria punya tips perbaikan
- **Catatan per entri**: judul/deskripsi kosong, belum ada angka dampak, belum mulai dengan kata kerja aksi
- **Ekspor**: PDF (dialog cetak, A4 presisi), DOCX (Word asli, bisa diedit), JSON (backup/impor)
- **Foto opsional**, pratinjau live, zoom, urutan entri bisa dinaikkan/diturunkan
- **Auto-save** ke localStorage, dark/light mode, responsif

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Vercel

```bash
npx vercel --prod
```

Atau import repo di vercel.com (framework auto-detect Next.js, tanpa env var).

## Privasi

Tidak ada backend, tidak ada database, tidak ada API key. Semua data CV hidup di `localStorage` browser kamu. Ekspor JSON untuk backup.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript · lucide-react · docx
