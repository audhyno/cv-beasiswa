import type { CVData, Item, Skill, Lang } from "./types";

export type TemplateId = CVData["template"];

export function downloadJson(d: CVData) {
  const blob = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cv-beasiswa-${(d.personal.fullName || "draft").toLowerCase().replace(/\s+/g, "-")}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Gagal baca file"));
    r.readAsText(file);
  });
}

export function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
      reject(new Error("Format harus PNG/JPG/WebP"));
      return;
    }
    if (file.size > 3_000_000) {
      reject(new Error("Maksimal 3 MB"));
      return;
    }
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Gagal baca gambar"));
    r.readAsDataURL(file);
  });
}

const ITEM_KEYS: (keyof Item)[] = ["title", "org", "start", "end", "desc", "tags", "link"];

function sanitizeItem(raw: unknown): Item | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  return {
    id: typeof r.id === "string" ? r.id : Math.random().toString(36).slice(2, 10),
    title: String(r.title ?? "").slice(0, 140),
    org: String(r.org ?? "").slice(0, 140),
    start: String(r.start ?? "").slice(0, 40),
    end: String(r.end ?? "").slice(0, 40),
    desc: String(r.desc ?? "").slice(0, 2000),
    tags: Array.isArray(r.tags) ? r.tags.slice(0, 6).map((t) => String(t).slice(0, 40)) : [],
    link: typeof r.link === "string" ? r.link.slice(0, 300) : undefined,
  };
}

function sanitizeSkill(raw: unknown): Skill | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const level = Number(r.level);
  return {
    id: typeof r.id === "string" ? r.id : Math.random().toString(36).slice(2, 10),
    name: String(r.name ?? "").slice(0, 60),
    level: Number.isFinite(level) ? Math.min(100, Math.max(0, level)) : 70,
    category: String(r.category ?? "Teknis").slice(0, 30),
  };
}

function sanitizeLang(raw: unknown): Lang | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  return {
    id: typeof r.id === "string" ? r.id : Math.random().toString(36).slice(2, 10),
    name: String(r.name ?? "").slice(0, 40),
    level: String(r.level ?? "Native").slice(0, 40),
    score: String(r.score ?? "").slice(0, 40),
  };
}

export function parseCV(json: string): CVData | null {
  try {
    const raw = JSON.parse(json) as Record<string, unknown>;
    const p = (raw.personal ?? {}) as Record<string, unknown>;
    const str = (k: string, max = 200): string => String(p[k] ?? "").slice(0, max);
    const photo = typeof raw.photo === "string" && raw.photo.length < 4_000_000 ? raw.photo : null;
    const arr = (k: string, fn: (x: unknown) => unknown): unknown[] =>
      Array.isArray(raw[k]) ? (raw[k] as unknown[]).slice(0, 30).map(fn).filter(Boolean) : [];
    const TEMPLATES = ["classic", "modern", "compact", "elegant", "sidebar", "minimal"];
    return {
      template: (TEMPLATES.includes(String(raw.template)) ? String(raw.template) : "classic") as CVData["template"],
      accent: /^#[0-9a-fA-F]{6}$/.test(String(raw.accent)) ? String(raw.accent) : "#1f3a8a",
      fontScale: Number.isFinite(Number(raw.fontScale)) ? Math.min(1.15, Math.max(0.9, Number(raw.fontScale))) : 1,
      photo,
      personal: {
        fullName: str("fullName", 80),
        headline: str("headline", 120),
        email: str("email", 120),
        phone: str("phone", 40),
        city: str("city", 80),
        website: str("website", 120),
        linkedin: str("linkedin", 160),
        summary: str("summary", 1200),
      },
      education: arr("education", sanitizeItem) as Item[],
      experience: arr("experience", sanitizeItem) as Item[],
      orgs: arr("orgs", sanitizeItem) as Item[],
      achievements: arr("achievements", sanitizeItem) as Item[],
      skills: arr("skills", sanitizeSkill) as Skill[],
      langs: arr("langs", sanitizeLang) as Lang[],
    };
  } catch {
    return null;
  }
}

export { ITEM_KEYS };
