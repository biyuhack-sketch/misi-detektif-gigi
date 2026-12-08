# Misi Detektif Gigi — Next.js Learning Platform

Redesign platform pembelajaran dari HTML sumber, menggunakan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lenis, dan Lucide React.

## Menjalankan project

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Build produksi

```bash
npm run build
npm start
```

## Catatan implementasi

- Seluruh isi materi, urutan enam bagian, paragraf contoh/kuis, kunci jawaban, alasan jawaban, instruksi kerja berpasangan, tiket keluar, dan pesan penutup berasal dari HTML sumber.
- Aktivitas contoh mempertahankan tombol untuk menampilkan penandaan ide pokok/pendukung.
- Kuis mempertahankan empat paragraf, urutan tampilan kalimat (termasuk urutan khusus paragraf 3 dan 4), umpan balik jawaban salah, serta penjelasan ketika jawaban benar.
- Progress hanya bersifat sesi (state React), tidak disimpan dan tidak mengklaim capaian permanen.
- Theme switch, navigasi responsif, smooth scroll, reduced-motion preference, dan layout mobile/tablet disediakan.
