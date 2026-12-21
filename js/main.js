/* =========================================================
   Tema (terang/gelap) & bahasa (EN/ID)

   Cara kerja bahasa:
   - Teks bahasa Inggris ditulis langsung di index.html.
   - Elemen yang bisa diterjemahkan diberi atribut data-i18n="kunci".
   - Terjemahan Indonesia ada di objek ID di bawah, dengan kunci yang sama.
   - Untuk menambah/mengubah teks: ubah versi Inggris di HTML,
     lalu ubah versi Indonesia di sini.
   ========================================================= */

const ID = {
  /* Navigasi & sidebar */
  "nav.home": "Beranda",
  "nav.projects": "Proyek",
  "nav.about": "Tentang",
  "nav.contact": "Kontak",
  "side.title": "Keahlian Saya",
  "lib.1": "Perencanaan &amp; Delivery Proyek",
  "lib.2": "Manajemen Stakeholder",
  "lib.3": "Agile &amp; Scrum",
  "lib.4": "Manajemen Risiko &amp; Isu",
  "lib.5": "Koordinasi Tim &amp; Sumber Daya",
  "lib.6": "Penyelarasan Produk &amp; Bisnis",
  "lib.meta": "Keahlian inti",

  /* Hero */
  "hero.eyebrow": "Portofolio",
  "hero.meta": "Product Manager di Sagara Technology &middot; Jakarta, Indonesia",
  "hero.cta": "Chat via WhatsApp",
  "hero.view": "Lihat Proyek",

  /* Projects */
  "proj.title": "Proyek Pilihan",
  "proj.sub": "Kumpulan produk, eksperimen AI, dan solusi digital yang telah saya bangun dan selesaikan.",
  "p1.desc": "Aplikasi retail berbasis AI dengan fitur penemuan produk yang cerdas. Masuk Top 10 dengan skor juri 84,95/100.",
  "p2.title": "Generasi &amp; Editing Gambar AI",
  "p2.desc": "Implementasi generative AI yang mencakup text-to-image, image-to-image, inpainting, outpainting, dan penyempurnaan gambar.",
  "p3.title": "Prediksi Harga Laptop",
  "p3.desc": "Pipeline MLOps end-to-end dengan Random Forest, hyperparameter tuning, experiment tracking, model serving, dan monitoring sistem.",
  "p4.desc": "Platform kesehatan untuk penilaian risiko mortalitas sirosis, dikembangkan dalam empat sprint dengan implementasi full-stack.",
  "p5.title": "Revamp Website Sagara Technology",
  "p5.desc": "Memimpin revamp website end-to-end dari discovery hingga peluncuran, memperbaiki arsitektur informasi dan pengalaman pengguna dengan penyelesaian 100%.",
  "p6.desc": "Memimpin delivery produk melalui rilis web dan mobile, mengoordinasikan lima engineer, dan mencapai serah terima klien 100%.",
  "p7.desc": "Concept plan dan roadmap indeks Katadata × Sagara yang memeringkat 100 eksekutif keuangan teratas Indonesia berdasarkan lima domain penilaian berbobot, ditenagai pipeline data AI.",
  "p8.title": "C-Level Intelligence Index: Konten",
  "p8.desc": "Rencana produksi konten bersama Fremantle yang mengubah peringkat dan profil eksekutif Top 100 C-Level Intelligence Index menjadi konten media yang menarik.",

  /* About */
  "about.title": "Tentang Saya",
  "about.lead": "Saya Project Manager berbasis data dengan pengalaman 2 tahun memimpin proyek yang mengubah ide menjadi solusi berdampak.",
  "about.body": "Saya berfokus pada strategi produk, inovasi digital, dan solusi berbasis AI. Pendekatan saya menjembatani teknologi dan bisnis untuk mengubah ide menjadi produk yang benar-benar dapat digunakan orang.",
  "stat.years": "2 thn",
  "stat.exp": "Pengalaman",
  "stat.led": "Proyek dipimpin",

  /* Experience */
  "exp.title": "Pengalaman",
  "head.company": "Perusahaan",
  "head.role": "Peran",
  "head.period": "Periode",
  "d.highlights": "Pencapaian",
  "d.projects": "Proyek",
  "yr.now": "2026–Sekarang",
  "d.goal": "Tujuan",
  "d.role": "Peran",
  "d.outcome": "Hasil",
  "d.role.lead": "Memimpin proyek, menyiapkan dokumentasi, dan menguji aplikasi sesuai kebutuhan spesifik.",

  "t1.goal": "Membangun indeks kredibel yang memeringkat 100 eksekutif keuangan dan ekonomi teratas Indonesia, dirilis bersama oleh Katadata dan Sagara.",
  "t1.role": "Mengelola dan mengoordinasikan proyek antara Sagara dan Katadata, mulai dari scoping dan metodologi hingga pipeline data, verifikasi, dan roadmap peluncuran.",
  "t1.o1": "Concept plan dan roadmap empat fase untuk indeks",
  "t1.o2": "Kerangka penilaian transparan dengan lima domain penilaian",

  "t2.title": "C-Level Intelligence Index: Konten",
  "t2.goal": "Mengubah peringkat dan profil eksekutif C-Level Intelligence Index menjadi konten media yang menarik.",
  "t2.role": "Mengelola dan mengoordinasikan produksi konten antara Sagara dan Fremantle, menyelaraskan data indeks dengan rencana konten.",
  "t2.o1": "Rencana produksi konten berbasis data indeks",
  "t2.o2": "Data storytelling yang membawa Top 100 ke audiens yang lebih luas",

  "t3.title": "CEO SUITE – Aplikasi Pemesanan Ruangan",
  "t3.goal": "Meningkatkan fungsi operasional bisnis inti CEO SUITE: pemesanan ruangan.",
  "t3.o1": "Aplikasi web dan mobile yang berfungsi penuh",
  "t3.o2": "Peningkatan KPI dan jumlah pemesanan ruangan CEO SUITE",

  "t4.title": "Revamp Website Sagara",
  "t4.goal": "Membuat versi baru website Sagara yang efisien, komprehensif, dan stabil.",
  "t4.o1": "Meningkatkan KPI Sagara Technology",
  "t4.o2": "Penyampaian portofolio dan informasi Sagara yang lebih sederhana dan efektif",

  "t5.title": "Amoure – Aplikasi Retail Online",
  "t5.sub": "Bangkit Academy · dipimpin oleh GoTo, Google &amp; Traveloka",
  "t5.goal": "Mengembangkan aplikasi retail pakaian online yang menekan biaya pengguna dan mengurangi polusi fast fashion.",
  "t5.role": "Membangun aplikasi mobile sambil memimpin proyek dan menyiapkan dokumentasinya.",
  "t5.o1": "Aplikasi mobile yang berfungsi penuh dengan sistem AI terintegrasi",
  "t5.o2": "Top 10 aplikasi terbaik dengan skor 84,95",

  "t6.title": "CirrhoCheck – Kalkulator Prediksi Sirosis",
  "t6.goal": "Membuat kalkulator yang memperkirakan kemungkinan sirosis pada pasien yang menunjukkan gejala.",
  "t6.role": "Berperan sebagai fullstack engineer sekaligus project manager, membawa produk dari 0% hingga 100% fungsionalitas.",
  "t6.o1": "Website responsif yang berfungsi penuh dengan 100% uji bug selesai",
  "t6.o2": "Membuat pemeriksaan sirosis lebih efisien bagi tenaga medis RSUI, terutama dokter",

  "w1.loc": "Jakarta Pusat",
  "w1.role": "Product Manager",
  "w1.period": "Des 2025 – Sekarang",
  "w1.b1": "Memimpin revamp website secara end-to-end dari discovery hingga 100% selesai, memperbaiki arsitektur informasi dan UX.",
  "w1.b2": "Membawa CEO Suite Workspace hingga 100% serah terima ke klien, merilis versi web dan mobile bersama 5 engineer.",
  "w1.b3": "Menjalankan Learning Management System dan Admin Dashboard Karang Taruna skala nasional bersama 2 engineer dalam 1 bulan.",

  "w2.loc": "Depok, Jawa Barat",
  "w2.role": "Asisten Dosen, Sistem Interaksi",
  "w2.period": "Feb 2025 – Jul 2025",
  "w2.b1": "Membimbing 63 mahasiswa dalam 5 tim proyek melalui pengembangan UI yang terstruktur, dari wireframe hingga prototipe akhir.",
  "w2.b2": "Mengadakan review mingguan untuk 5 tim proyek selama 21 minggu, membantu mahasiswa mengatasi hambatan dan menyelesaikan deliverable akhir.",

  /* Skills */
  "skills.title": "Ringkasan Keahlian",
  "s1.title": "Perencanaan Proyek",
  "s1.desc": "Definisi scope, timeline, milestone",
  "s2.title": "Delivery Proyek",
  "s2.desc": "Optimasi traffic organik, pelacakan performa berbayar",
  "s3.title": "Komunikasi Stakeholder",
  "s3.desc": "Penyelarasan tim, update, koordinasi lintas fungsi",
  "s4.title": "Pelacakan Performa",
  "s4.desc": "KPI, laporan progres, evaluasi proyek",
  "s5.title": "Dokumentasi &amp; Tools",
  "s5.desc": "Dokumentasi proyek, requirement, tools proyek",

  /* Contact & player bar */
  "contact.title": "Mari Terhubung",
  "contact.sub": "Terbuka untuk peluang product dan project management, kolaborasi, atau sekadar ngobrol tentang membangun produk yang bermanfaat.",
  "player.label": "Sedang mengerjakan",
  "player.cta": "Hubungi Saya",
};

/* Teks yang bukan isi elemen (judul tab, label tombol) */
const META = {
  en: {
    title: "Portfolio — Raden Dhaneswara Timur",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  id: {
    title: "Portofolio — Raden Dhaneswara Timur",
    toLight: "Ganti ke mode terang",
    toDark: "Ganti ke mode gelap",
  },
};

const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const langBtns = document.querySelectorAll("[data-lang]");
const i18nNodes = document.querySelectorAll("[data-i18n]");

/* Simpan teks Inggris asli dari HTML supaya bisa dikembalikan */
i18nNodes.forEach((el) => { el.dataset.en = el.innerHTML; });

function save(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* mode privat: abaikan */ }
}

function load(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function currentLang() {
  return root.lang === "id" ? "id" : "en";
}

/* ----- Tema ----- */
function updateThemeLabel() {
  const isLight = root.dataset.theme === "light";
  const text = META[currentLang()][isLight ? "toDark" : "toLight"];
  themeBtn.setAttribute("aria-label", text);
  themeBtn.title = text;
}

function setTheme(theme) {
  root.dataset.theme = theme;
  save("theme", theme);
  updateThemeLabel();
}

themeBtn.addEventListener("click", () => {
  setTheme(root.dataset.theme === "light" ? "dark" : "light");
});

/* ----- Bahasa ----- */
function setLang(lang) {
  i18nNodes.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === "id" && ID[key] ? ID[key] : el.dataset.en;
  });
  root.lang = lang;
  document.title = META[lang].title;
  langBtns.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  save("lang", lang);
  updateThemeLabel();
}

langBtns.forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

/* ----- Mulai: pakai pilihan terakhir pengunjung ----- */
setLang(load("lang") === "id" ? "id" : "en");
updateThemeLabel();
