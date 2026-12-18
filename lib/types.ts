export type Item = {
  id: string;
  title: string;
  org: string;
  start: string;
  end: string;
  desc: string;
  tags: string[];
  link?: string;
};

export type Skill = {
  id: string;
  name: string;
  level: number;
  category: string;
};

export type Lang = {
  id: string;
  name: string;
  level: string;
  score: string;
};

export type TemplateId = "classic" | "modern" | "compact" | "elegant" | "sidebar" | "minimal";

export type CVData = {
  template: TemplateId;
  accent: string;
  fontScale: number;
  photo: string | null;
  personal: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    city: string;
    website: string;
    linkedin: string;
    summary: string;
  };
  education: Item[];
  experience: Item[];
  orgs: Item[];
  achievements: Item[];
  skills: Skill[];
  langs: Lang[];
};

export const emptyItem = (): Item => ({
  id: Math.random().toString(36).slice(2, 10),
  title: "",
  org: "",
  start: "",
  end: "",
  desc: "",
  tags: [],
});

export const emptySkill = (): Skill => ({
  id: Math.random().toString(36).slice(2, 10),
  name: "",
  level: 70,
  category: "Teknis",
});

export const emptyLang = (): Lang => ({
  id: Math.random().toString(36).slice(2, 10),
  name: "",
  level: "Native",
  score: "",
});

export const defaultCV = (): CVData => ({
  template: "classic",
  accent: "#1f3a8a",
  fontScale: 1,
  photo: null,
  personal: {
    fullName: "",
    headline: "",
    email: "",
    phone: "",
    city: "",
    website: "",
    linkedin: "",
    summary: "",
  },
  education: [],
  experience: [],
  orgs: [],
  achievements: [],
  skills: [],
  langs: [],
});

export const sampleCV = (): CVData => ({
  template: "classic",
  accent: "#1f3a8a",
  fontScale: 1,
  photo: null,
  personal: {
    fullName: "Raka Pratama Wijaya",
    headline: "Mahasiswa Ilmu Komputer · LPDP Awardee 2027 (target)",
    email: "raka.pratama@email.com",
    phone: "+62 812-3456-7890",
    city: "Depok, Jawa Barat",
    website: "rakapratama.dev",
    linkedin: "linkedin.com/in/rakapratama",
    summary:
      "Mahasiswa Ilmu Komputer semester 8 dengan IPK 3.86, fokus pada kecerdasan buatan untuk pendidikan. Memimpin 3 program pengabdian masyarakat dengan total 1.200 penerima manfaat dan menerbitkan 2 paper nasional. Mencari beasiswa magister untuk riset AI edukasi di Inggris.",
  },
  education: [
    {
      id: "edu1",
      title: "S1 Ilmu Komputer",
      org: "Universitas Indonesia",
      start: "2022",
      end: "2026",
      desc: "IPK 3.86/4.00 · Skripsi: sistem rekomendasi beasiswa berbasis NLP untuk siswa SMA",
      tags: ["Cum Laude", "Beasiswa Karya Bakti UI"],
    },
    {
      id: "edu2",
      title: "SMA Negeri 3 Jakarta — MIPA",
      org: "Nilai rapor rata-rata 92",
      start: "2019",
      end: "2022",
      desc: "Peringkat 1 sejak kelas X · Ketua OSIS periode 2021/2022",
      tags: [],
    },
  ],
  experience: [
    {
      id: "exp1",
      title: "Machine Learning Research Intern",
      org: "Badan Riset dan Inovasi Nasional (BRIN)",
      start: "Jul 2025",
      end: "Des 2025",
      desc: "Membangun model klasifikasi teks Bahasa Indonesia untuk screening proposal riset (akurasi 91%). Menyusun pipeline data 40.000 dokumen dan menerbitkan 1 paper di seminar nasional.",
      tags: ["Python", "PyTorch", "NLP"],
    },
    {
      id: "exp2",
      title: "Founder & Lead Mentor",
      org: "Kelas Coding Desa — program literasi digital",
      start: "Jan 2024",
      end: "Sekarang",
      desc: "Menginisiasi dan memimpin pelatihan coding untuk 180 siswa SMA di 4 desa. Mengelola 12 mentor sukarelawan dan kemitraan dengan 2 dinas pendidikan.",
      tags: ["Leadership", "Fundraising", "Community"],
    },
  ],
  orgs: [
    {
      id: "org1",
      title: "Ketua Divisi Riset",
      org: "Himpunan Mahasiswa Ilmu Komputer UI",
      start: "2024",
      end: "2025",
      desc: "Memimpin tim 15 orang; menjalankan 4 riset mahasiswa dan 2 publikasi nasional.",
      tags: [],
    },
    {
      id: "org2",
      title: "Relawan Pengajar",
      org: "Rumah Belajar Sahabat",
      start: "2023",
      end: "2024",
      desc: "Mengajar matematika dan komputer untuk 40 anak dari keluarga prasejahtera.",
      tags: [],
    },
  ],
  achievements: [
    {
      id: "ach1",
      title: "Juara 2 Gemastik — Kategori Riset Data",
      org: "Kementerian Komdigi",
      start: "2025",
      end: "",
      desc: "Dipilih dari 380 tim; model prediksi dropout mahasiswa dengan akurasi 89%.",
      tags: [],
    },
    {
      id: "ach2",
      title: "Paper Nasional Terbaik",
      org: "Seminar Nasional Sains Data",
      start: "2025",
      end: "",
      desc: "Sistem rekomendasi beasiswa berbasis NLP untuk siswa SMA.",
      tags: [],
    },
    {
      id: "ach3",
      title: "Finalis Beasiswa Karya Bakti UI",
      org: "Universitas Indonesia",
      start: "2024",
      end: "",
      desc: "Seleksi prestasi akademik dan kepemimpinan; salah satu dari 20 penerima.",
      tags: [],
    },
  ],
  skills: [
    { id: "sk1", name: "Python", level: 90, category: "Teknis" },
    { id: "sk2", name: "Machine Learning", level: 82, category: "Teknis" },
    { id: "sk3", name: "Public Speaking", level: 85, category: "Soft" },
    { id: "sk4", name: "Penulisan Proposal", level: 88, category: "Soft" },
    { id: "sk5", name: "Inggris (IELTS 7.5)", level: 85, category: "Bahasa" },
  ],
  langs: [
    { id: "lg1", name: "Indonesia", level: "Native", score: "" },
    { id: "lg2", name: "Inggris", level: "Proficient", score: "IELTS 7.5" },
  ],
});
