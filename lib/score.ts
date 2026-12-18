import type { CVData, Item, Skill, Lang } from "./types";

export type Check = {
  id: string;
  label: string;
  ok: boolean;
  weight: number;
  tip: string;
};

const ACTION_VERBS = [
  "memimpin", "menginisiasi", "membangun", "mengelola", "mengembangkan", "mengajar", "menyusun",
  "merancang", "menjalankan", "mengorganisir", "mengkoordinasi", "meneliti", "menganalisis", "menerbitkan",
  "menciptakan", "mendirikan", "mempublikasikan", "meningkatkan", "meraih", "menjuarai", "melatih",
  "lead", "led", "built", "developed", "managed", "created", "designed", "founded", "initiated",
  "organized", "coordinated", "published", "improved", "trained", "achieved", "won", "directed", "launched",
];

const WEAK_WORDS = /\b(bantu|membantu|ikut|terlibat|bertanggung jawab|ikut serta|mengerjakan|help|helped|assisted|responsible for|worked on)\b/gi;
const NUM_RE = /\b(\d[\d.,]*\s?(%|persen|orang|siswa|mahasiswa|tim|peserta|penerima|paper|publikasi|penghargaan|juara|tahun|bulan|kali|juta|ribu|rb|jt)|\d+(\.\d+)?\s?(\/|dari)\s?\d|IPK\s?\d|peringkat\s?\d|\d{4})/i;

export function countWords(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

function hasVerb(s: string): boolean {
  const low = s.toLowerCase();
  return ACTION_VERBS.some((v) => low.startsWith(v) || low.includes(` ${v} `) || low.startsWith(v + " "));
}

function hasNumber(s: string): boolean {
  return NUM_RE.test(s);
}

export function scoreCV(d: CVData): { checks: Check[]; score: number } {
  const p = d.personal;
  const allItems: Item[] = [...d.experience, ...d.orgs, ...d.achievements];
  const descs = [...d.education, ...allItems].map((i) => i.desc.trim()).filter(Boolean);
  const bullets = descs.flatMap((x) => x.split(/\n|•|·|\u2022/)).map((x) => x.trim()).filter((x) => x.length > 12);

  const checks: Check[] = [
    {
      id: "contact",
      label: "Kontak lengkap",
      weight: 10,
      ok: [p.fullName, p.email, p.phone, p.city].every((x) => x.trim().length > 1),
      tip: "Isi nama, email, no. HP, dan kota. Email kampus/formal lebih diutamakan.",
    },
    {
      id: "email",
      label: "Email valid & profesional",
      weight: 5,
      ok: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email) && !/\d{5,}/.test(p.email),
      tip: "Gunakan email nama.nama@domain, hindari angka acak atau nickname.",
    },
    {
      id: "summary",
      label: "Ringkasan 40–70 kata",
      weight: 12,
      ok: (() => {
        const w = countWords(p.summary);
        return w >= 35 && w <= 80;
      })(),
      tip: "Tulis 2–3 kalimat: siapa kamu, pencapaian terukur, dan tujuan beasiswa.",
    },
    {
      id: "headline",
      label: "Headline / tujuan beasiswa",
      weight: 6,
      ok: p.headline.trim().length > 6,
      tip: "Contoh: Mahasiswa Teknik Sipil · target MSc di TU Delft.",
    },
    {
      id: "edu",
      label: "Pendidikan tercatat",
      weight: 10,
      ok: d.education.length > 0 && d.education[0].org.trim().length > 1,
      tip: "Tambahkan pendidikan terakhir: gelar, institusi, tahun, IPK.",
    },
    {
      id: "gpa",
      label: "Prestasi akademik angka jelas",
      weight: 6,
      ok: /(IPK|GPA|nilai|rata-rata)\s*\d/i.test(descs.join(" ")),
      tip: "Sebutkan IPK/GPA atau rata-rata rapor secara eksplisit.",
    },
    {
      id: "exp",
      label: "Pengalaman / organisasi (min 2)",
      weight: 12,
      ok: d.experience.length + d.orgs.length >= 2,
      tip: "Beasiswa menilai kepemimpinan & kontribusi. Tambahkan minimal 2 pengalaman.",
    },
    {
      id: "ach",
      label: "Penghargaan / prestasi",
      weight: 10,
      ok: d.achievements.length >= 1,
      tip: "Tambahkan minimal satu penghargaan atau prestasi (juara, paper, finalis).",
    },
    {
      id: "verb",
      label: "Kalimat pakai kata kerja aksi",
      weight: 8,
      ok: bullets.length > 0 && bullets.filter(hasVerb).length / bullets.length >= 0.45,
      tip: "Mulai tiap bullet dengan kata kerja: Memimpin, Membangun, Menerbitkan.",
    },
    {
      id: "quant",
      label: "Pencapaian terukur (angka/dampak)",
      weight: 12,
      ok: bullets.length > 0 && bullets.filter(hasNumber).length >= Math.max(2, Math.ceil(bullets.length * 0.5)),
      tip: "Banyak pencapaian butuh angka: jumlah orang, persen peningkatan, IPK, nominal dana.",
    },
    {
      id: "weak",
      label: "Tanpa frasa lemah",
      weight: 5,
      ok: !WEAK_WORDS.test(descs.join(" ")),
      tip: "Ganti 'membantu/ikut serta/bertanggung jawab' dengan kata aksi kuat.",
    },
    {
      id: "skills",
      label: "Keterampilan relevan (min 3)",
      weight: 8,
      ok: d.skills.filter((s) => s.name.trim()).length >= 3,
      tip: "Tambahkan minimal 3 skill teknis/soft yang relevan dengan bidang beasiswa.",
    },
    {
      id: "langs",
      label: "Kemampuan bahasa",
      weight: 6,
      ok: d.langs.filter((l) => l.name.trim()).length >= 1 && d.langs.some((l) => l.name.trim() && l.level.trim()),
      tip: "Sebutkan bahasa dan levelnya; skor IELTS/TOEFL jika ada.",
    },
    {
      id: "length",
      label: "Kepadatan cukup (tidak terlalu tipis)",
      weight: 10,
      ok: descs.reduce((n, x) => n + countWords(x), 0) >= 80,
      tip: "Perkaya deskripsi pengalaman dengan konteks, aksi, dan hasil (metode STAR).",
    },
    {
      id: "links",
      label: "Tautan pendukung (LinkedIn/portofolio)",
      weight: 5,
      ok: p.linkedin.trim().length > 4 || p.website.trim().length > 4,
      tip: "Cantumkan LinkedIn atau portofolio agar reviewer bisa verifikasi.",
    },
  ];

  const total = checks.reduce((n, c) => n + c.weight, 0);
  const got = checks.reduce((n, c) => n + (c.ok ? c.weight : 0), 0);
  return { checks, score: Math.round((got / total) * 100) };
}

export type Issue = { level: "error" | "warn" | "ok"; text: string };

export function itemIssues(it: Item): Issue[] {
  const out: Issue[] = [];
  if (!it.title.trim()) out.push({ level: "error", text: "Judul/posisi kosong" });
  if (!it.org.trim()) out.push({ level: "warn", text: "Institusi/instansi kosong" });
  if (!it.start.trim()) out.push({ level: "warn", text: "Tahun mulai kosong" });
  if (!it.desc.trim()) out.push({ level: "error", text: "Deskripsi kosong — tulis dampak dengan angka" });
  else {
    const first = it.desc.trim().split(/\s+/)[0].toLowerCase();
    if (!hasVerb(first) && !hasVerb(it.desc)) out.push({ level: "warn", text: "Mulai dengan kata kerja aksi (Memimpin…)" });
    if (!hasNumber(it.desc)) out.push({ level: "warn", text: "Belum ada angka dampak" });
  }
  return out;
}

export function normalizeScore(s: string): string {
  return s.replace(/[^0-9a-zA-Z .,/-]/g, "").trim();
}

export function cleanItem(it: Item): Item {
  return {
    ...it,
    title: it.title.trim(),
    org: it.org.trim(),
    start: it.start.trim(),
    end: it.end.trim(),
    desc: it.desc.trim(),
    tags: it.tags.map((t) => t.trim()).filter(Boolean),
  };
}

export function hasContent(d: CVData): boolean {
  return Boolean(d.personal.fullName.trim() || d.education.length || d.experience.length || d.achievements.length);
}

export function completion(d: CVData): number {
  return scoreCV(d).score;
}

export function skillList(skills: Skill[]): Skill[] {
  return skills.filter((s) => s.name.trim());
}

export function langList(langs: Lang[]): Lang[] {
  return langs.filter((l) => l.name.trim());
}
