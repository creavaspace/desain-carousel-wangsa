# Arketipe Slide Carousel WANGSA (4 Konsep Sampul + 7 Arketipe Isi Modular)

Setiap slide adalah satu berkas HTML mandiri (1080 × 1350 px). Gunakan kerangka bersama di bawah, lalu pilih **1 konsep sampul (1–4)** dan kombinasikan **arketipe isi (A–G)** sesuai naskah.

---

## Kerangka Bersama (Semua Slide)

```html
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>WANGSA — Slide NN</title>
<style>
  /* 1. Tempel isi assets/poster-viewport-base.css di sini */
  :root {
    --black: #0D0E12;
    --white: #FFFFFF;
    --ink: #222222;
    --muted: #666666;
    --red: #C4161C;
    --yellow: #FFD91A;
    --ochre: #B8960B;
    --font-display: 'Archivo', sans-serif;
    --font-body: 'Open Sans', sans-serif;
  }
  .brand-logo {
    position: absolute; top: 50px; left: 50%; transform: translateX(-50%);
    height: 76px; width: auto; z-index: 20;
  }
  /* Pemusatan vertikal optik untuk slide isi */
  .content-center {
    position: absolute; top: 140px; bottom: 90px; left: 64px; right: 64px;
    display: flex; flex-direction: column; justify-content: center;
    padding-bottom: 24px; z-index: 12;
  }
  /* Label Transparansi Visual (AI vs Foto Asli) */
  .visual-credit {
    position: absolute; right: 64px; bottom: 98px; z-index: 18;
    font-family: var(--font-body); font-size: 18px; font-weight: 400;
    letter-spacing: 0.03em; color: rgba(255, 255, 255, 0.65);
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
  }
  .visual-credit-dark { color: rgba(34, 34, 34, 0.62); text-shadow: none; }
  /* 2. Tempel CSS footer dari assets/footer-snippet.html */
  /* 3. Tempel CSS arketipe slide di bawah */
</style>
</head>
<body>
<div class="poster-viewport"><div class="poster-stage" data-poster-width="1080" data-poster-height="1350">
  <main class="poster">
    <!-- Isi arketipe + logo + kredit visual + footer resmi -->
  </main>
</div></div>
</body>
</html>
```

---

## BAGIAN I — 4 KONSEP SAMPUL (COVER)

### Konsep 1 — Sampul Dokumenter Investigatif B&W
Foto dokumenter hitam-putih 35 mm penuh, scrim atas & bawah, judul `Archivo` rata tengah putih + blok sorotan merah marun `#C4161C`.
- Jarak aman: logo berakhir di `y = 126px`, blok judul dimulai di `top >= 210px` (jarak `>= 84px`).

```css
.c1-poster { background: #0D0E12; color: #FFFFFF; }
.c1-photo {
  position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover;
  filter: grayscale(100%) contrast(1.12); z-index: 1;
}
.c1-scrim {
  position: absolute; inset: 0; z-index: 4; pointer-events: none;
  background: linear-gradient(to bottom,
    rgba(13,14,18,0.82) 0%, rgba(13,14,18,0.52) 34%,
    rgba(13,14,18,0.18) 60%, rgba(13,14,18,0.88) 100%);
}
.c1-head {
  position: absolute; top: 215px; left: 88px; right: 88px; z-index: 12; text-align: center;
}
.c1-title {
  margin: 0; font-family: var(--font-display); font-size: 66px; font-weight: 800;
  line-height: 1.18; letter-spacing: -0.02em; color: #FFFFFF;
}
.c1-hl {
  display: inline-block; background: var(--red); color: #FFFFFF;
  padding: 4px 16px 6px; margin-top: 8px;
}
.c1-lead {
  position: absolute; left: 88px; right: 88px; bottom: 162px; z-index: 12; text-align: center;
  margin: 0; font-family: var(--font-body); font-size: 23px; line-height: 1.55;
  color: rgba(255,255,255,0.92);
}
```

---

### Konsep 2 — Full-Bleed Cinematic Reportase Berwarna (Arah B)
Satu adegan film dokumenter berwarna penuh (WAJIB lewat `scripts/grade-wangsa-color.py`).
- **Standar jarak aman terverifikasi:** logo `top: 50px; height: 76px` (bawah `126px`), blok judul mulai `top: 230px` (**`104px` ruang napas**), lead bawah di `bottom: 164px` (**`~86px` di atas footer**), kredit di `bottom: 100px`.
- Jika subjek foto padat di atas dan ruang gelap ada di bawah, pindahkan `.c2-title-wrap` ke sepertiga bawah (`bottom: 168px`) tanpa mengubah jarak logo/footer.

```css
.c2-poster { background: #0D1014; color: #F6F3EC; }
.c2-photo {
  position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover; z-index: 1;
}
.c2-vignette {
  position: absolute; inset: 0; z-index: 4; pointer-events: none;
  background:
    radial-gradient(ellipse 90% 55% at 50% 58%, rgba(10,13,16,0) 36%, rgba(8,10,13,0.42) 100%),
    linear-gradient(to bottom,
      rgba(11,15,20,0.44) 0%, rgba(11,15,20,0.16) 38%,
      rgba(11,15,20,0) 56%, rgba(9,11,14,0.72) 78%, rgba(8,10,13,0.95) 100%);
}
.c2-title-wrap {
  position: absolute; top: 230px; left: 88px; right: 88px; z-index: 14; text-align: center;
}
.c2-loc {
  margin-bottom: 20px; font-family: var(--font-body); font-size: 14px; font-weight: 600;
  letter-spacing: 0.28em; text-transform: uppercase; color: rgba(246,243,236,0.80);
}
.c2-title { margin: 0; font-family: var(--font-display); text-shadow: 0 6px 28px rgba(7,10,14,0.55); }
.c2-title .t-huge {
  display: block; font-size: 96px; font-weight: 900; line-height: 0.92;
  letter-spacing: -0.03em; text-transform: uppercase; color: #F7F4ED;
}
.c2-title .t-mid {
  display: block; margin-top: 8px; font-size: 54px; font-weight: 800; line-height: 1.04;
  letter-spacing: 0.015em; text-transform: uppercase; color: #F7F4ED;
}
.c2-title .t-sub {
  display: block; margin-top: 16px; font-size: 33px; font-weight: 700; line-height: 1.2;
  color: var(--yellow);
}
.c2-bottom-copy {
  position: absolute; left: 96px; right: 96px; bottom: 164px; z-index: 14; text-align: center;
}
.c2-lead {
  margin: 0; font-family: var(--font-body); font-size: 21px; line-height: 1.58;
  color: rgba(246,243,236,0.93); text-shadow: 0 2px 14px rgba(0,0,0,0.72);
}
```

---

### Konsep 3 — Kampanye Putih Atas + Potongan Langit Tajam & Cahaya (Gaya Sungai Woyla)
Kanvas atas putih bersih (`#FFFFFF`) dengan logo WANGSA gelap + judul kapital `Archivo` besar rata tengah (hitam `#0D0E12` + punchline emas oker `#B8960B` atau merah `#C4161C`).
- **WAJIB:** Potong langit foto lapangan menjadi transparan/putih bersih (*sky cutout*) agar **bentuk ujung daun, pepohonan, atau siluet objek tetap tajam** di atas putih—**JANGAN** gunakan gradasi kabut putih mendatar (`.c3-fade-top` linear-gradient dilarang!). Gunakan hanya `.c3-light-ray` (sorotan cahaya terarah lembut di satu sudut/titik).

```css
.c3-poster { background: #FFFFFF; color: #0D0E12; }
.c3-photo-cutout {
  /* PNG foto lapangan dengan langit sudah dipotong bersih ke transparan/putih */
  position: absolute; left: 0; right: 0; bottom: 0; width: 1080px; height: auto;
  max-height: 860px; object-fit: cover; object-position: bottom center; z-index: 2;
}
.c3-light-ray {
  /* Sorotan cahaya halus terarah di satu titik (bukan gradasi kabut penuh) */
  position: absolute; left: 52%; top: 430px; width: 420px; height: 420px;
  transform: translateX(-50%); z-index: 4; pointer-events: none;
  background: radial-gradient(circle at 50% 45%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 45%, rgba(255,255,255,0) 75%);
  mix-blend-mode: screen;
}
.c3-fade-bottom {
  position: absolute; left: 0; right: 0; bottom: 0; height: 150px; z-index: 5; pointer-events: none;
  background: linear-gradient(to top, rgba(13,14,18,0.82) 0%, rgba(13,14,18,0) 100%);
}
.c3-head {
  position: absolute; top: 205px; left: 76px; right: 76px; height: 320px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;
}
.c3-title {
  margin: 0; font-family: var(--font-display); font-size: 72px; font-weight: 900;
  line-height: 1.06; letter-spacing: -0.025em; text-transform: uppercase; color: var(--black);
}
.c3-accent-ochre { color: var(--ochre); }
.c3-accent-red { color: var(--red); }
```

---

### Konsep 4 — Sampul Tokoh Cutout + Latar B&W Gelap (Simetris Poros Tengah)
Foto potongan (*cutout* PNG transparan) tokoh berwarna di poros tengah bawah atas latar foto dokumenter B&W gelap, dipadu **judul `Archivo` rata tengah simetris** + blok sorotan merah marun `#C4161C` di antara logo (`>= 75px` di bawah logo) dan kepala tokoh.

```css
.c4-poster { background: #0D0E12; color: #FFFFFF; }
.c4-bg {
  position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover;
  filter: grayscale(100%) contrast(1.15) brightness(0.46); z-index: 1;
}
.c4-top-scrim {
  position: absolute; left: 0; right: 0; top: 0; height: 580px; z-index: 4; pointer-events: none;
  background: linear-gradient(to bottom, rgba(13,14,18,0.92) 0%, rgba(13,14,18,0.68) 65%, rgba(13,14,18,0) 100%);
}
.c4-head {
  position: absolute; top: 215px; left: 92px; right: 92px; z-index: 14; text-align: center;
}
.c4-title {
  margin: 0; font-family: var(--font-display); font-size: 62px; font-weight: 800;
  line-height: 1.18; letter-spacing: -0.02em; color: #FFFFFF;
}
.c4-hl {
  display: inline-block; background: var(--red); color: #FFFFFF;
  padding: 6px 20px 8px; margin-top: 8px;
}
.c4-cutout {
  position: absolute; left: 50%; transform: translateX(-50%);
  bottom: 0; height: 740px; width: auto; max-width: 960px; object-fit: contain;
  z-index: 8; filter: drop-shadow(0 12px 28px rgba(0,0,0,0.45));
}
.c4-bottom-scrim {
  position: absolute; left: 0; right: 0; bottom: 0; height: 170px; z-index: 10; pointer-events: none;
  background: linear-gradient(to top, rgba(13,14,18,0.92) 0%, rgba(13,14,18,0) 100%);
}
```

---

## BAGIAN II — 7 ARKETIPE SLIDE ISI MODULAR

### Arketipe A — Split Panorama Kiri/Kanan (68% Putih + 32% Strip 346×1350)
Untuk dua slide berurutan yang berbagi satu foto panorama (B&W atau warna ter-grading).
**Wajib pra-potong** panorama menjadi dua strip tepat `346 × 1350 px` agar lolos QA tanpa overflow:
- Slide kiri: strip di `right: 0; width: 346px;`, konten di `left: 64px; width: 616px;`, footer memakai `footer-dark footer-col-left`.
- Slide kanan: strip di `left: 0; width: 346px;`, konten di `left: 400px; width: 616px;`, footer memakai `footer-dark footer-col-right`.

```css
.a-poster { background: #FFFFFF; color: #0D0E12; }
.a-strip { position: absolute; top: 0; bottom: 0; width: 346px; z-index: 2; overflow: hidden; }
.a-strip-right { right: 0; }
.a-strip-left { left: 0; }
.a-strip img { width: 346px; height: 1350px; object-fit: cover; }
.a-col {
  position: absolute; top: 140px; bottom: 90px; width: 616px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center; padding-bottom: 24px;
}
.a-col-left { left: 64px; }
.a-col-right { left: 400px; }
.a-h2 {
  margin: 0 0 22px; font-family: var(--font-display); font-size: 46px; font-weight: 800;
  line-height: 1.12; color: var(--black);
}
.a-timeline { border-left: 3px solid var(--red); padding-left: 22px; display: flex; flex-direction: column; gap: 20px; }
.a-date { font-family: var(--font-display); font-size: 22px; font-weight: 800; color: var(--red); }
.a-body { margin: 4px 0 0; font-family: var(--font-body); font-size: 22px; line-height: 1.52; color: var(--ink); }
.a-q {
  margin-top: 26px; padding-left: 18px; border-left: 4px solid var(--red);
  font-family: var(--font-body); font-size: 22px; font-weight: 700; line-height: 1.48; color: var(--black);
}
.a-strip-credit {
  position: absolute; bottom: 20px; left: 16px; right: 16px; z-index: 6; text-align: right;
  font-family: var(--font-body); font-size: 16px; color: rgba(255,255,255,0.78);
  text-shadow: 0 1px 6px rgba(0,0,0,0.8);
}
```

---

### Arketipe B — Infografis Kontras Data + Pull-Quote (Kanvas Putih)
Untuk perbandingan angka/blok (mis. 7-vs-1, statistik anggaran) + kutipan narasumber. Tidak memakai foto, sehingga **tanpa label kredit AI/foto**.

```css
.b-poster { background: #FFFFFF; color: #0D0E12; }
.b-grid-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin: 24px 0 32px; }
.b-stat-box { border-top: 4px solid var(--black); padding-top: 18px; }
.b-stat-box.is-anomaly { border-top-color: var(--red); }
.b-num { font-family: var(--font-display); font-size: 86px; font-weight: 900; line-height: 0.95; color: var(--black); }
.b-stat-box.is-anomaly .b-num { color: var(--red); }
.b-label { margin-top: 8px; font-family: var(--font-body); font-size: 21px; font-weight: 600; color: var(--ink); }
.b-quote {
  margin: 0; padding-left: 24px; border-left: 4px solid var(--red);
  font-family: var(--font-body); font-size: 25px; font-weight: 600; font-style: italic;
  line-height: 1.5; color: var(--black);
}
.b-source { margin-top: 12px; font-family: var(--font-body); font-size: 19px; font-weight: 600; color: var(--muted); }
```

---

### Arketipe C — Kutipan Tokoh Cutout Besar & Dominan (Kanvas Putih)
Kanvas putih bersih dengan tanda kutip besar `“` merah marun, teks kutipan tinggi & tegas di kolom kiri (~51% lebar), nama & jabatan tokoh, berdampingan dengan **potret tokoh close-up besar di kanan (~49–52% lebar)** yang mengalir penuh sampai tepi kanan dan dasar kanvas (tanpa menciut di pojok atau pudar putih mengambang di atas footer).

```css
.c-poster { background: #FFFFFF; color: #0D0E12; }
.c-portrait-hero {
  position: absolute; right: 0; bottom: 0; width: 610px; height: 1050px;
  object-fit: contain; object-position: right bottom; z-index: 4;
}
.c-bottom-scrim {
  /* Kontras halus di dasar kanvas agar footer putih terbaca tajam di atas jas/pakaian tokoh */
  position: absolute; left: 0; right: 0; bottom: 0; height: 220px; z-index: 8; pointer-events: none;
  background: linear-gradient(to top, rgba(13,14,18,0.88) 0%, rgba(13,14,18,0.42) 48%, rgba(13,14,18,0) 100%);
}
.c-quote-col {
  position: absolute; top: 205px; left: 64px; width: 540px; z-index: 12;
}
.c-mark {
  font-family: var(--font-display); font-size: 132px; font-weight: 900; line-height: 0.72;
  color: var(--red); margin-bottom: 18px;
}
.c-quote-text {
  margin: 0; font-family: var(--font-body); font-size: 32px; font-weight: 400;
  line-height: 1.44; color: var(--black);
}
.c-quote-text strong { font-weight: 700; }
.c-rule { width: 56px; height: 4px; background: var(--red); margin: 28px 0 18px; }
.c-name { font-family: var(--font-display); font-size: 30px; font-weight: 800; color: var(--black); }
.c-title { margin-top: 4px; font-family: var(--font-body); font-size: 21px; color: var(--muted); }
```

---

### Arketipe D — Foto Aksi Berwarna Penuh + Panel Kaca Buram Asli (*Frosted Glass*)
Foto lapangan berwarna penuh (hasil `grade-wangsa-color.py`) yang tetap cerah dan hidup, ditimpa **panel kaca buram transparan asli** (`border-radius: 24px`, latar putih sangat transparan `rgba(255,255,255,0.12)`, `backdrop-filter: blur(10px) saturate(115%)`, pinggiran putih tipis `1.5px solid rgba(255,255,255,0.50)`, **tanpa garis aksen tebal di kiri**, **bukan kotak/tabel hitam pekat**). Teks putih tajam dengan `text-shadow` halus + sorotan merah `#C4161C` atau kuning `#FFD91A` (pilih satu saja per slide).

```css
.d-poster { background: #0D0E12; color: #FFFFFF; }
.d-photo { position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover; z-index: 1; }
.d-scrim {
  /* Scrim sangat ringan agar foto di belakang kaca tetap cerah dan hidup */
  position: absolute; inset: 0; z-index: 3; pointer-events: none;
  background: linear-gradient(to bottom,
    rgba(13,14,18,0.38) 0%, rgba(13,14,18,0.12) 45%, rgba(13,14,18,0.68) 100%);
}
.d-panel-wrap {
  position: absolute; top: 205px; bottom: 138px; left: 64px; right: 64px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center; gap: 22px;
}
.d-glass {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px) saturate(115%);
  -webkit-backdrop-filter: blur(10px) saturate(115%);
  border: 1.5px solid rgba(255, 255, 255, 0.50);
  border-radius: 24px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  padding: 32px 38px;
}
.d-h2 {
  margin: 0 0 16px; font-family: var(--font-display); font-size: 42px; font-weight: 800;
  line-height: 1.18; color: #FFFFFF; text-shadow: 0 2px 10px rgba(0,0,0,0.55);
}
.d-accent-yellow { color: var(--yellow); }
.d-accent-red-hl { background: var(--red); color: #FFFFFF; padding: 2px 10px; box-decoration-break: clone; }
.d-body {
  margin: 0; font-family: var(--font-body); font-size: 25px; line-height: 1.56;
  color: #FFFFFF; text-shadow: 0 1px 6px rgba(0,0,0,0.60);
}
```

---

### Arketipe E — Daftar Poin (`a, b, c` / `1, 2, 3`) di atas Foto Gelap Pudar
Diadaptasi dari slide regulasi/teknis WANGSA: atas gelap `#0D0E12` memudar ke foto dokumenter di bawah, judul kuning `#FFD91A`, diikuti strip daftar transparan gelap tipis dengan label huruf/angka tebal.

```css
.e-poster { background: #0D0E12; color: #FFFFFF; }
.e-photo {
  position: absolute; left: 0; right: 0; bottom: 0; height: 760px; width: 1080px;
  object-fit: cover; z-index: 1; opacity: 0.52;
}
.e-fade {
  position: absolute; inset: 0; z-index: 3; pointer-events: none;
  background: linear-gradient(to bottom, #0D0E12 0%, #0D0E12 38%, rgba(13,14,18,0.62) 72%, rgba(13,14,18,0.92) 100%);
}
.e-wrap {
  position: absolute; top: 205px; bottom: 138px; left: 64px; right: 64px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center;
}
.e-h2 {
  margin: 0 0 26px; font-family: var(--font-display); font-size: 46px; font-weight: 800;
  line-height: 1.14; color: var(--yellow); text-transform: uppercase;
}
.e-list { display: flex; flex-direction: column; gap: 14px; }
.e-item {
  display: grid; grid-template-columns: 52px 1fr; gap: 16px; align-items: start;
  background: rgba(13, 14, 18, 0.72); border-left: 3px solid var(--yellow);
  padding: 18px 22px;
}
.e-key { font-family: var(--font-display); font-size: 26px; font-weight: 900; color: var(--yellow); }
.e-text { font-family: var(--font-body); font-size: 22px; line-height: 1.5; color: rgba(255,255,255,0.94); }
```

---

### Arketipe F — Interlude Foto Gelap Penuh + Tipografi Putih & Kuning `#FFD91A`
Slide jeda reflektif di tengah carousel: foto dokumenter penuh digelapkan halus, teks besar putih + penekanan kuning `#FFD91A` langsung di atas foto tanpa kotak.

```css
.f-poster { background: #0D0E12; color: #FFFFFF; }
.f-photo { position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover; z-index: 1; }
.f-scrim {
  position: absolute; inset: 0; z-index: 3; pointer-events: none;
  background: rgba(13, 14, 18, 0.68);
}
.f-wrap {
  position: absolute; top: 205px; bottom: 138px; left: 76px; right: 76px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center;
}
.f-h2 {
  margin: 0 0 24px; font-family: var(--font-display); font-size: 54px; font-weight: 800;
  line-height: 1.15; color: #FFFFFF;
}
.f-yellow { color: var(--yellow); }
.f-body { margin: 0; font-family: var(--font-body); font-size: 25px; line-height: 1.58; color: rgba(255,255,255,0.92); }
.f-q {
  margin-top: 28px; padding-left: 20px; border-left: 4px solid var(--yellow);
  font-family: var(--font-body); font-size: 25px; font-weight: 700; line-height: 1.48; color: var(--yellow);
}
```

---

### Arketipe G — Putih Atas + Foto Bawah & Strip CTA Tajam (Penutup)
Kanvas putih di atas bertemu foto dokumenter (B&W untuk Konsep 1, atau berwarna ter-grading untuk Konsep 2/3/4) di bawah. Pada slide terakhir, tambahkan bar CTA editorial tajam penuh lebar.

```css
.g-poster { background: #FFFFFF; color: #0D0E12; }
.g-photo-wrap { position: absolute; left: 0; right: 0; bottom: 0; height: 560px; z-index: 1; overflow: hidden; }
.g-photo { width: 100%; height: 100%; object-fit: cover; }
.g-fade-top {
  position: absolute; left: 0; right: 0; top: 0; height: 220px; z-index: 3; pointer-events: none;
  background: linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0) 100%);
}
.g-fade-bottom {
  position: absolute; left: 0; right: 0; bottom: 0; height: 190px; z-index: 4; pointer-events: none;
  background: linear-gradient(to top, rgba(13,14,18,0.90) 0%, rgba(13,14,18,0) 100%);
}
.g-top-text {
  position: absolute; top: 205px; left: 64px; right: 64px; height: 560px; z-index: 12;
  display: flex; flex-direction: column; justify-content: center;
}
.g-h2 {
  margin: 0 0 20px; font-family: var(--font-display); font-size: 50px; font-weight: 800;
  line-height: 1.14; color: var(--black);
}
.g-hl { display: inline-block; background: var(--red); color: #FFFFFF; padding: 2px 14px 4px; margin-top: 4px; }
.g-body { margin: 0; font-family: var(--font-body); font-size: 24px; line-height: 1.55; color: var(--ink); }
.g-cta {
  margin-top: 28px; background: #111111; border-left: 8px solid var(--red);
  padding: 20px 26px; display: flex; justify-content: space-between; align-items: center;
  font-family: var(--font-display); font-size: 24px; font-weight: 800; color: #FFFFFF;
}
```
