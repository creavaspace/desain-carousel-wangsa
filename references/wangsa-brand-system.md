# Sistem Desain Carousel WANGSA (Brand Kit & 4 Konsep Modular)

Dokumen ini mengunci identitas merek WANGSA secara seragam untuk seluruh tim sekaligus menyediakan **4 konsep sampul/seri yang bisa dirotasi** dan **7 arketipe slide isi modular** agar feed media sosial WANGSA tetap segar tanpa pernah kehilangan karakter editorialnya.

---

## 1. Konstanta Merek Terkunci (Tidak Berubah Antar-Konsep)

### 1.1 Kanvas & Margin Aman
- Ukuran kanvas: **1080 × 1350 px** (Instagram Feed 4:5).
- Margin aman kiri–kanan: **64 px** (area isi maksimal 952 px; untuk judul rata tengah yang simetris, gunakan margin kiri–kanan **88–96 px**).
- Dilarang memotong teks, ikon, atau wajah subjek oleh tepi kanvas.

### 1.2 Logo & Aturan Jarak Aman Wajib
- Posisi: **tengah atas**, `top: 50px`, tinggi resmi **`76px`** (`width: auto`), sehingga tepi bawah logo berakhir di `y = 126px`.
- Varian otomatis mengikuti latar:
  - `assets/wangsa_logo_white.png` untuk latar gelap atau foto gelap.
  - `assets/wangsa_logo_dark.png` untuk latar putih/terang.
- **Aturan Jarak Aman Logo (WAJIB):** jarak bersih antara tepi bawah logo (`y = 126px`) dan elemen teks/kicker/judul pertama **minimal `75px`** (ideal **`85–110px`**, mulai `y >= 205–235px` pada sampul penuh). Teks tidak boleh pernah terasa mendekati atau hampir menyentuh logo.
- **Aturan Jarak Aman Footer (WAJIB):** jarak bersih antara baris terbawah teks/lead dan tepi atas footer resmi **minimal `55–70px`** (ideal `bottom >= 155px` untuk blok teks bawah pada slide penuh).

### 1.3 Brand Kit WANGSA — Sistem Warna 4 Peran
| Peran | Hex | Pemakaian |
|---|---|---|
| **Hitam Editorial** | `#0D0E12` | Latar slide gelap, teks judul utama di slide terang. |
| **Putih Bersih** | `#FFFFFF` | Latar slide terang, teks utama di slide gelap/foto penuh. |
| **Abu Teks & Metadata** | `#222222` / `#666666` | Teks paragraf, footer slide terang (`#222222`), tanggal, label sumber, kutipan sekunder. |
| **Merah Marun Editorial** | `#C4161C` | Blok sorotan frasa judul sampul, tanda kutip & garis kiri slide terang, titik anomali infografis, aksen bar CTA. |
| **Kuning WANGSA** | `#FFD91A` | Aksen judul/kata kunci pada **latar gelap atau foto gelap** (Konsep 2, Arketipe D/E/F). Jangan dipakai sebagai teks di atas putih. |
| **Emas Oker Kampanye** | `#B8960B` | Khusus aksen kata kunci di atas **latar putih bersih** (Konsep 3 Gaya Sungai Woyla) agar kontras tetap tajam menggantikan kuning terang. |

- **Aturan Disiplin Warna:** jangan menggabungkan merah `#C4161C` dan kuning `#FFD91A` dalam satu slide yang sama (pengecualian satu-satunya adalah pita kuning di dalam logo resmi WANGSA).

### 1.4 Brand Kit WANGSA — Tipografi
- **`Archivo` (700 Bold, 800 ExtraBold, 900 Black):** judul utama, angka besar infografis, nama tokoh/headline besar, dan teks CTA.
- **`Open Sans` (400 Regular, 600 SemiBold, 700 Bold, 600 Italic):** paragraf isi, lead, kutipan narasumber, label kicker/metadata, kredit foto/AI, dan footer resmi.
- Dilarang memakai `font-synthesis`; pastikan kedua font benar-benar termuat di Chromium saat QA (`fontStatus: "loaded"`).
- Atur pemenggalan baris judul dengan `<br>` secara sadar agar tidak ada satu kata menggantung sendirian (*orphan*) dan blok sorotan merah tidak memotong ekor huruf (`g`, `j`, `p`, `q`, `y`).
- **Aturan Simetri Poros Tengah:** pada sampul dengan logo, potret/subjek utama, dan footer yang berada di poros tengah (terutama Konsep 1, Konsep 2, Konsep 3, dan Konsep 4), **judul wajib rata tengah (`text-align: center`) dengan margin kiri–kanan seimbang (~88–96px)** agar tidak berat sebelah menempel ke pinggir kiri.

### 1.5 Geometri Editorial & Kaca Buram Asli (Bukan Kotak Hitam / Web-UI)
- **Dilarang:** kartu aplikasi buram dengan `box-shadow` berat, kotak abu-abu generik, tombol CTA membulat, atau **kotak/tabel hitam pekat** (`rgba(13,14,18,0.75–0.85)`) yang menutupi foto di belakangnya.
- **Untuk slide data/teks/CTA (Arketipe A, B, E, G):** gunakan garis potong tegas (`1–4px`), tipografi berjenjang, dan blok sorotan tajam (`0–2px` radius).
- **Untuk panel kaca di atas foto lapangan (Arketipe D):** wajib memakai **efek kaca buram transparan asli (*frosted glassmorphism*)** — sudut membulat lembut (`border-radius: 22–26px`), latar sangat tembus pandang (`rgba(255,255,255,0.12)` atau maksimal `rgba(13,14,18,0.18)`), `backdrop-filter: blur(10px) saturate(115%)`, pinggiran putih tipis berkilau (`1.5px solid rgba(255,255,255,0.50)` + inner highlight atas tipis), **tanpa garis aksen tebal di sisi kiri**, sehingga foto berwarna di belakangnya tetap cerah dan terlihat jelas menembus kaca.

### 1.6 Pemusatan Vertikal Optik (Slide Isi)
- Semua slide isi (terutama latar putih dan interlude gelap) wajib memusatkan blok kontennya secara optik di antara logo dan footer:
  `top: 140px; bottom: 90px; display: flex; flex-direction: column; justify-content: center; padding-bottom: 24px;`
- Pada slide Konsep 3 / Arketipe G, pusatkan teks secara seimbang di area putih atas di atas siluet/foto bawah.

### 1.7 Footer Resmi (Satu Baris, Semua Slide)
- Format seragam dari `assets/footer-snippet.html`:
  `[Globe] wangsa.or.id  |  [YouTube] [Instagram] [TikTok] @wahanagenerasiaceh`
- Tanpa label `FOLLOW US :`, huruf kecil semua, `wangsa.or.id` tanpa `@`, handle `@wahanagenerasiaceh` tanpa garis bawah.
- Slide putih murni: kelas `footer-dark` (`#222222`) langsung di atas putih **tanpa kabut/gradasi abu-abu**.
- Slide gelap / foto bawah / Arketipe C dengan jas gelap penuh di bawah: kelas `footer-light` (`#FFFFFF`) dengan keterbacaan bersih.
- Slide split panorama: tambahkan `footer-col-left` atau `footer-col-right` agar footer terpusat di kolom teks putih.

---

## 2. Fotografi, Color Grading Otomatis & Transparansi Visual

### 2.1 Dua Mode Fotografi
1. **Dokumenter Hitam-Putih 35 mm (Konsep 1 & latar belakang Konsep 4):** kontras tinggi, grain halus, tanpa teks/logo/watermark di dalam gambar.
2. **Dokumenter Berwarna Sinematik (Konsep 2, Konsep 3, foto aksi Arketipe D/E, & cutout tokoh Konsep 4 / Arketipe C):**
   - **WAJIB lewat skrip color grading otomatis** sebelum dipasang ke HTML agar foto dari kamera HP, DSLR, atau kiriman WhatsApp tim punya *mood* film dokumenter yang seragam:
     ```bash
     python3 scripts/grade-wangsa-color.py foto-mentah.jpg assets/foto-graded.jpg
     ```
   - Skrip ini otomatis menormalkan *white balance* & eksposur lintas kamera, melindungi warna kulit agar natural, meredam hijau kamera HP yang terlalu menyala menjadi *slate-pine* dalam, memperkaya aksen karat/merah dan oker, menerapkan kurva S filmis dengan hitam beludru, *split-toning* lembut, vinyet tipis, dan grain 35 mm.

### 2.2 Transparansi Visual (WAJIB)
- **Gambar hasil generate AI:** WAJIB menampilkan label HTML terpisah `Ilustrasi AI` (`Open Sans`, `18px`, halus, tidak menimpa teks/footer/subjek). Jika potret asli dipadu latar AI (mis. Konsep 4), tulis `Foto tokoh: WANGSA · Latar: Ilustrasi AI`. Pada pasangan split panorama bergambar AI, **kedua slide** wajib menampilkan `Ilustrasi AI` di dalam strip fotonya.
- **Foto dokumentasi asli dari tim / website WANGSA:** JANGAN beri label `Ilustrasi AI`. Tampilkan kredit foto asli `Foto: WANGSA` (atau `Foto: [Nama Fotografer/Sumber]` bila diberikan).
- **Slide murni infografis/teks tanpa foto:** tidak perlu label kredit.

---

## 3. Empat Konsep Sampul & Seri yang Bisa Dirotasi

Untuk menjaga feed tetap dinamis tanpa kehilangan identitas WANGSA, rotasikan **4 konsep** berikut sesuai jenis konten (atau ikuti pilihan eksplisit user/tim):

### Konsep 1 — Dokumenter Investigatif B&W
- **Karakter:** Sampul foto hitam-putih 35 mm penuh dengan judul rata tengah `Archivo` + blok sorotan merah marun `#C4161C` pada frasa kunci judul, dipadu slide isi putih/B&W split panorama, infografis data, interlude gelap beraksen kuning `#FFD91A`, dan penutup putih-ke-foto B&W + strip CTA tajam.
- **Paling cocok untuk:** Kajian mendalam, investigasi tata kelola, temuan audit, bedah aturan/pasal hukum.

### Konsep 2 — Full-Bleed Cinematic Reportase Berwarna (Arah B)
- **Karakter:** Satu adegan film dokumenter berwarna 4:5 penuh dari tepi ke tepi (hasil `grade-wangsa-color.py`), tanpa belahan 50/50 ala template berita kilat. Logo putih tengah atas dengan jarak lega (`>= 85–105px`), kicker lokasi/tanggal + judul monumental `Archivo` rata tengah putih dan subjudul/aksen kuning `#FFD91A` yang duduk organik di ruang negatif foto (langit atas atau sepertiga bawah), serta teks pengantar lega di atas footer (`>= 65–85px`).
- **Paling cocok untuk:** Reportase lapangan, aksi advokasi, liputan lingkungan/tambang, forum warga, isu aktual.

### Konsep 3 — Kampanye Putih Atas + Potongan Langit Tajam & Cahaya (Gaya Sungai Woyla)
- **Karakter:** Separuh atas kanvas berwarna putih bersih (`#FFFFFF`) dengan logo WANGSA gelap di tengah atas dan judul `Archivo` kapital besar rata tengah (hitam `#0D0E12` + frasa penekanan emas oker `#B8960B` atau merah marun `#C4161C`).
- **Aturan Transisi Foto (WAJIB):** potong/bersihkan bagian langit foto ke putih bersih (*sky cutout*) sehingga **siluet ujung daun, pepohonan, bangunan, atau subjek lapangan tetap tajam dan jelas** bertemu langsung dengan putih atas, lalu padukan hanya dengan **sorotan cahaya halus terarah (*light ray / soft glow*)** di satu area—**JANGAN** menutup garis horizon/dedaunan dengan gradasi kabut putih mendatar yang mengaburkan detail daun!
- **Paling cocok untuk:** Seruan publik, kampanye lingkungan/sosial, pernyataan sikap keras, peringatan isu strategis.

### Konsep 4 — Tokoh & Suara Publik (Cutout Portrait + Editorial Quote)
- **Karakter:**
  - **Sampul:** foto potongan (*cutout*) tokoh/pimpinan berwarna di poros tengah depan di atas latar foto dokumenter B&W gelap, dengan **judul `Archivo` rata tengah simetris** + blok sorotan merah marun `#C4161C` di antara logo dan kepala tokoh (jarak bawah logo `>= 75px`, margin kiri–kanan seimbang ~92px).
  - **Slide Kutipan (Arketipe C):** kanvas putih bersih dengan tanda kutip besar `“` merah marun dan teks kutipan tegas di kolom kiri atas–tengah (~50–52% lebar), berdampingan dengan **potret tokoh close-up besar dan dominan di sisi kanan (~48–52% lebar)** yang tingginya sejajar kutipan dan mengalir penuh hingga tepi kanan serta dasar kanvas (tidak boleh menciut kecil di pojok kanan bawah atau dipotong pudar putih mengambang di atas footer).
- **Paling cocok untuk:** Pernyataan resmi pimpinan, tanggapan pers/sidang, sorotan Podcast WANGSA / Spekulasi Live / Mimbar Rakyat, dan suara warga.

---

## 4. Pustaka 7 Arketipe Slide Isi Modular (Bisa Dikombinasikan)

Di dalam satu carousel, slide isi dapat dikombinasikan bebas dari 7 arketipe berikut (hindari dua slide gelap berturut-turut bila memungkinkan):

| Kode | Arketipe | Latar & Visual | Cocok Untuk |
|---|---|---|---|
| **A** | **Split Panorama Kiri/Kanan** | 68% putih + 32% strip foto pra-potong 346×1350 (B&W atau warna ter-grading) | Kronologi/timeline vertikal, dasar hukum 2 kolom, dua slide berpasangan |
| **B** | **Infografis Kontras Data + Pull-Quote** | Putih bersih, angka/diagram `Archivo` + kutipan garis kiri merah | Perbandingan (mis. 7-vs-1), statistik anggaran, temuan data |
| **C** | **Kutipan Tokoh Cutout Besar** | Putih bersih, `“` merah + kutipan tinggi di kiri (~51%) + potret besar dominan sampai tepi kanan–bawah | Pernyataan narasumber, pejabat, warga, atau kutipan podcast |
| **D** | **Foto Aksi Berwarna + Panel Kaca Buram Asli** | Foto aksi cerah ter-grading + panel *frosted glass* transparan (`border-radius: 24px`, blur `10px`, pinggir putih tipis, tanpa garis kiri tebal, bukan kotak hitam pekat) | Poin advokasi, tuntutan aksi, ringkasan peristiwa di atas foto lapangan |
| **E** | **Daftar Poin (`a,b,c` / `1,2,3`) di atas Foto Gelap Pudar** | Atas gelap `#0D0E12` memudar ke foto dokumenter, judul `#FFD91A`, strip daftar tipis | Poin regulasi, syarat teknis, rincian temuan/tuntutan berpoin |
| **F** | **Interlude Foto Gelap + Tipografi Putih & Kuning** | Foto dokumenter penuh digelapkan halus, teks besar putih + `#FFD91A` langsung di atas foto | Pertanyaan kunci, jeda reflektif, pernyataan pemantik di tengah carousel |
| **G** | **Putih Atas + Foto Bawah & Strip CTA Tajam** | Putih atas ke foto (B&W/warna) + bar CTA penuh `#111111` bergaris kiri `#C4161C` | Slide menjelang akhir & slide penutup resmi dengan ajakan baca/aksi |

---

## 5. Checklist QA Sebelum Serah Terima
1. Jalankan `node scripts/poster-qa.mjs slide-NN.html --png slide-NN.png --report slide-NN-qa.json` — wajib **0 error dan 0 warning**.
2. Pastikan `fontStatus: "loaded"` (Archivo & Open Sans benar-benar aktif).
3. Verifikasi visual PNG:
   - Naskah 100% sama persis dengan teks tim.
   - Jarak bersih logo ke teks pertama `>= 75px`; jarak teks bawah ke footer `>= 55px`.
   - Sampul berporos tengah memakai judul rata tengah simetris (tidak menempel berat sebelah ke kiri).
   - Arketipe C menampilkan potret besar penuh sampai tepi kanan–bawah (tidak menciut di pojok).
   - Arketipe D memakai kaca buram transparan asli yang memperlihatkan foto di belakangnya (bukan kotak/tabel hitam pekat).
   - Konsep 3 memotong langit bersih ke putih sehingga siluet daun/objek tajam + cahaya halus (bukan gradasi kabut mendatar).
   - Tidak ada merah `#C4161C` dan kuning `#FFD91A` bercampur dalam satu slide.
   - Foto berwarna sudah melewati `grade-wangsa-color.py`.
   - Label `Ilustrasi AI` ada pada semua gambar AI, `Foto: WANGSA` pada foto asli, dan tidak ada label pada slide tanpa foto.
   - Footer satu baris seragam rapi tanpa kabut abu-abu di slide putih.
