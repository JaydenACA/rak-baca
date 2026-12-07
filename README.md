# Rak Baca

Pembaca buku digital pribadi ala Kindle untuk iPad. EPUB, PDF, Word (DOCX), TXT, Markdown, dan HTML
diubah menjadi halaman buku yang tenang: tema Putih, Sepia, Hijau, dan Gelap, pilihan huruf, cahaya hangat,
penanda, dan posisi baca yang selalu diingat.

## Memasang di iPad

1. Buka alamat situs Rak Baca di **Safari**.
2. Ketuk tombol **Bagikan**, lalu **Tambahkan ke Layar Utama**.
3. Buka Rak Baca dari ikonnya. Aplikasi terbuka layar penuh dan tetap bisa dipakai tanpa internet.

Buku disimpan di iPad itu saja. Gunakan **Cadangkan rak** di bagian bawah perpustakaan sesekali
dan simpan berkasnya ke iCloud Drive. **Pulihkan cadangan** membaca berkas itu kembali.

## Isi folder

- `index.html` – seluruh aplikasi
- `manifest.webmanifest`, `sw.js`, `icons/` – supaya bisa dipasang dan berjalan tanpa internet
- `vendor/` – JSZip 3.10.1 (MIT) dan PDF.js 3.11.174 (Apache 2.0) untuk membaca EPUB, DOCX, dan PDF
- `fonts/` – Literata, Source Serif 4, EB Garamond, Atkinson Hyperlegible (SIL Open Font License)

Folder ini bisa ditaruh di layanan hosting statis apa pun yang memakai HTTPS
(misalnya GitHub Pages atau Netlify). Tidak perlu server atau database.
