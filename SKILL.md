---
name: desain-carousel-wangsa
description: Buat desain carousel Instagram Feed 4:5 (1080×1350) standar Brand Kit WANGSA dengan 4 konsep sampul rotasi (1. Dokumenter B&W, 2. Full-Bleed Cinematic Berwarna, 3. Kampanye Putih Atas dengan Potongan Langit Tajam & Cahaya, 4. Tokoh Cutout Simetris & Kutipan Dominan) plus 7 arketipe slide isi modular termasuk panel kaca buram transparan asli, mode hemat token untuk bot tim, skrip color grading sinematik otomatis lintas kamera, label transparansi Ilustrasi AI vs Foto: WANGSA, footer seragam wangsa.or.id & @wahanagenerasiaceh, serta QA & ekspor PNG otomatis. Gunakan setiap kali user atau tim mengirim naskah carousel WANGSA untuk didesain.
---

# Desain Carousel WANGSA

Skill tim untuk membuat carousel Instagram WANGSA (1080 × 1350 px, 4:5) dari naskah dan/atau foto yang dikirim anggota tim. Identitas merek WANGSA **sudah dikunci seragam** (logo, font `Archivo` + `Open Sans`, sistem warna 4 peran, jarak aman, dan footer resmi), dengan **4 konsep sampul yang bisa dirotasi** dan **7 arketipe slide isi modular** yang bebas dikombinasikan agar feed tidak monoton.

Jangan menanyakan gaya desain dari nol atau menawarkan opsi acak di luar Brand Kit. Langsung pilih konsep paling cocok (atau ikuti pilihan user bila disebut, misalnya "pakai Konsep 2") dan kerjakan sampai tuntas.

## Mode Hemat Token (WAJIB untuk Bot Tim)
Agar kuota token tim tetap irit dan tidak habis karena loop revisi atau generate gambar berulang:
1. **Utamakan foto asli tim + skrip color grading lokal (`scripts/grade-wangsa-color.py`)** yang berjalan lokal (0 token AI). Jangan generate gambar AI bila foto asli tersedia; bila memang harus generate AI, batasi maksimal 1–2 gambar utama dan gunakan kembali untuk slide berpasangan/variasi crop.
2. **Jangan baca ulang file referensi berkali-kali**—cukup baca sekali bagian arketipe yang benar-benar dipakai di `assets/slide-archetypes.md`.
3. **Tulis semua HTML langsung ke disk, lalu render & QA semua slide sekaligus dalam 1 perintah Shell batch** (bukan satu per satu di banyak giliran).
4. **Batas maksimal 1 kali revisi QA otomatis:** hanya perbaiki slide yang benar-benar memunculkan error/warning di `poster-qa.mjs`, lalu langsung serahkan hasil PNG final. Jangan berputar-putar melakukan eksperimen pixel berulang-ulang.
5. **Jangan tempel kode HTML panjang di chat**—cukup kirim file PNG hasil akhir dan ringkasan singkat 2–3 baris.

## Berkas pendukung
- `references/wangsa-brand-system.md` — Brand Kit WANGSA lengkap (konstanta merek, jarak aman, simetri poros tengah, palet 4 peran, tipografi, 4 konsep sampul, 7 arketipe isi, transparansi visual, QA).
- `assets/slide-archetypes.md` — kode HTML/CSS siap salin untuk **4 Konsep Sampul** + **7 Arketipe Slide Isi**.
- `assets/footer-snippet.html` — footer resmi WANGSA satu baris (HTML + CSS + ikon SVG inline).
- `assets/wangsa_logo_white.png`, `assets/wangsa_logo_dark.png` — logo resmi.
- `assets/poster-viewport-base.css` — CSS dasar kanvas poster.
- `scripts/grade-wangsa-color.py` — skrip color grading sinematik otomatis agar foto berwarna dari kamera apa pun seragam.
- `scripts/poster-qa.mjs` — render PNG dan pemeriksaan QA otomatis.

## Aturan wajib (berlaku di semua 4 konsep)
- **Naskah tidak boleh diubah.** Pakai setiap kata, tanggal, angka, nama, kutipan, dan tanda baca persis seperti di naskah. Hanya keterangan visual standar (`Ilustrasi AI` atau `Foto: WANGSA`) yang boleh ditambahkan.
- **Kanvas & Logo:** 1080 × 1350 px, margin aman 64 px (88–96 px untuk judul rata tengah), logo resmi tinggi `76px` di tengah atas (`top: 50px`).
- **Jarak Aman Wajib:** jarak bersih bawah logo (`y = 126px`) ke teks pertama **minimal `75px`** (ideal `85–110px`); jarak teks bawah ke footer **minimal `55–70px`** (`bottom >= 155px`).
- **Simetri Poros Tengah (Sampul):** pada sampul dengan logo, tokoh/subjek, dan footer di poros tengah (Konsep 1, 2, 3, 4), judul **wajib rata tengah (`text-align: center`)** dengan margin kiri–kanan seimbang.
- **Tipografi Brand Kit:** `Archivo` (700/800/900) untuk judul, angka infografis, nama tokoh, dan CTA + `Open Sans` (400/600/700/600i) untuk isi, kutipan, label, kredit, dan footer.
- **Disiplin Warna:** hitam `#0D0E12`, putih `#FFFFFF`, abu `#222222`/`#666666`, merah marun `#C4161C` (sampul/slide terang), kuning WANGSA `#FFD91A` (latar/foto gelap), emas oker `#B8960B` (khusus aksen di atas putih pada Konsep 3). **Jangan menggabungkan merah `#C4161C` dan kuning `#FFD91A` pada satu slide** (kecuali pita logo).
- **Kaca Buram Asli vs Anti-Web-UI:** dilarang memakai kartu aplikasi berbayangan atau **kotak/tabel hitam pekat**. Untuk panel di atas foto lapangan (Arketipe D), wajib memakai **efek kaca buram transparan asli** (`border-radius: 24px`, `background: rgba(255,255,255,0.12)`, `backdrop-filter: blur(10px) saturate(115%)`, `border: 1.5px solid rgba(255,255,255,0.50)`, tanpa garis tebal kiri) agar foto di belakang tetap cerah dan terlihat jelas.
- **Potongan Langit Tajam Konsep 3:** potong bagian langit foto ke putih bersih (*sky cutout*) agar **siluet daun/pepohonan/objek tetap tajam**, padukan hanya dengan sorotan cahaya halus terarah—**jangan** menutup horizon dengan gradasi kabut putih mendatar.
- **Potret Tokoh Dominan Arketipe C:** potret cutout tokoh di sisi kanan wajib **besar dan dominan** (~49–52% lebar kanan) mengalir sampai tepi kanan dan dasar kanvas, tidak menciut di pojok kanan bawah.
- **Color Grading Wajib untuk Foto Berwarna Asli:** proses lewat `python3 scripts/grade-wangsa-color.py input.jpg assets/output-graded.jpg`.
- **Transparansi Visual Wajib:** `Ilustrasi AI` untuk gambar AI (`Foto tokoh: WANGSA · Latar: Ilustrasi AI` untuk gabungan potret asli + latar AI), `Foto: WANGSA` (atau kredit resmi) untuk foto asli, dan tanpa label untuk slide murni infografis/teks.
- **Footer Resmi Seragam:** satu baris di semua slide — Globe + `wangsa.or.id` | YouTube + Instagram + TikTok + `@wahanagenerasiaceh`. Slide putih pakai `footer-dark` bersih tanpa kabut abu-abu; slide gelap/foto pakai `footer-light`.

## Langkah kerja (Ringkas & Batch)
1. **Pilih Konsep Sampul (1–4) & Kombinasi Slide Isi (A–G):**
   - **Konsep 1:** Dokumenter Investigatif B&W (kajian, audit, hukum).
   - **Konsep 2:** Full-Bleed Cinematic Reportase Berwarna — Arah B (liputan lapangan, aksi, lingkungan).
   - **Konsep 3:** Kampanye Putih Atas + Potongan Langit Tajam & Cahaya (seruan publik, sikap keras).
   - **Konsep 4:** Tokoh & Suara Publik — Cutout Simetris + Slide Kutipan Besar (pernyataan pimpinan, podcast).
   - **Arketipe Isi:** A (Split Panorama 346×1350), B (Infografis Data + Pull-Quote), C (Kutipan Tokoh Cutout Besar), D (Foto Aksi + Panel Kaca Buram Asli), E (Daftar Poin `a/b/c` atau `1/2/3`), F (Interlude Gelap Putih & Kuning), G (Putih Atas + Foto Bawah & Strip CTA).
2. **Siapkan Aset dalam 1 Langkah:** jalankan `grade-wangsa-color.py` untuk semua foto berwarna, potong langit Konsep 3 / cutout tokoh Konsep 4–Arketipe C, atau pra-potong panorama `346×1350` untuk Arketipe A.
3. **Tulis Semua HTML & Render Batch:** buat `slide-01.html` … `slide-NN.html` lalu render + QA semua sekaligus dalam 1 perintah loop Shell:
   ```bash
   for f in slide-*.html; do
     base="${f%.html}"
     NODE_PATH=/tmp/pw-runtime/node_modules node scripts/poster-qa.mjs "$f" --png "${base}.png" --report "${base}-qa.json"
   done
   ```
4. **Cek QA & Serahkan:** target 0 error & 0 warning (`fontStatus: "loaded"`). Jika ada slide yang error/warning, perbaiki slide itu saja (maksimal 1 putaran revisi), lalu kirim seluruh PNG final berurutan.
