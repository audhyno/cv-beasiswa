"use client";

import { useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  FileText,
  Languages,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  Wrench,
} from "lucide-react";
import type { CVData, Item, Lang, Skill } from "@/lib/types";
import { emptyItem, emptyLang, emptySkill } from "@/lib/types";
import { itemIssues } from "@/lib/score";
import { readImage } from "@/lib/io";
import { ItemEditor, SectionCard, TagInput } from "./editor-ui";

const TABS = [
  { id: "personal", label: "Data Diri", icon: User },
  { id: "education", label: "Pendidikan", icon: BookOpen },
  { id: "experience", label: "Pengalaman", icon: Briefcase },
  { id: "orgs", label: "Organisasi", icon: Users },
  { id: "achievements", label: "Prestasi", icon: Award },
  { id: "skills", label: "Skill & Bahasa", icon: Wrench },
] as const;

type TabId = (typeof TABS)[number]["id"];

type Patch = (p: Partial<CVData>) => void;

export function Editor({ data, patch }: { data: CVData; patch: Patch }) {
  const [tab, setTab] = useState<TabId>("personal");

  return (
    <div className="space-y-4">
      <nav className="no-print flex gap-1.5 overflow-x-auto pb-1" aria-label="Bagian CV">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={active ? "page" : undefined}
              className="btn shrink-0 !rounded-xl"
              style={
                active
                  ? { background: "linear-gradient(135deg,#e2b14f,#d9a441)", color: "#1a1206", borderColor: "transparent", fontWeight: 700 }
                  : undefined
              }
            >
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </nav>

      {tab === "personal" && <Personal data={data} patch={patch} />}
      {tab === "education" && <ItemSection data={data} patch={patch} field="education" label="Pendidikan" hint="Gelar, institusi, tahun, IPK" icon={<BookOpen size={15} />} />}
      {tab === "experience" && <ItemSection data={data} patch={patch} field="experience" label="Pengalaman" hint="Kerja, magang, proyek, volunteer" icon={<Briefcase size={15} />} />}
      {tab === "orgs" && <ItemSection data={data} patch={patch} field="orgs" label="Organisasi" hint="Kepemimpinan & kegiatan" icon={<Users size={15} />} />}
      {tab === "achievements" && <ItemSection data={data} patch={patch} field="achievements" label="Prestasi" hint="Penghargaan, lomba, publikasi" icon={<Award size={15} />} />}
      {tab === "skills" && <SkillsSection data={data} patch={patch} />}
    </div>
  );
}

function Personal({ data, patch }: { data: CVData; patch: Patch }) {
  const p = data.personal;
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoErr, setPhotoErr] = useState<string | null>(null);

  const set = (k: keyof CVData["personal"], v: string) => patch({ personal: { ...p, [k]: v } });

  const words = p.summary.trim() ? p.summary.trim().split(/\s+/).length : 0;

  const onPhoto = async (f: File | undefined) => {
    if (!f) return;
    setPhotoErr(null);
    try {
      const url = await readImage(f);
      patch({ photo: url });
    } catch (e) {
      setPhotoErr(e instanceof Error ? e.message : "Gagal baca foto");
    }
  };

  return (
    <SectionCard title="Data Diri" subtitle="Kontak & ringkasan untuk reviewer beasiswa" icon={<User size={15} />}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="field-label">Nama lengkap *</span>
          <input className="input" value={p.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Raka Pratama Wijaya" autoComplete="name" />
        </label>
        <label className="sm:col-span-2">
          <span className="field-label">Headline / tujuan beasiswa</span>
          <input className="input" value={p.headline} onChange={(e) => set("headline", e.target.value)} placeholder="Mahasiswa Ilmu Komputer · target MSc di Inggris" />
        </label>
        <label>
          <span className="field-label">Email *</span>
          <input className="input" type="email" value={p.email} onChange={(e) => set("email", e.target.value)} placeholder="nama@email.com" autoComplete="email" />
        </label>
        <label>
          <span className="field-label">No. HP</span>
          <input className="input" type="tel" value={p.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+62 812-0000-0000" autoComplete="tel" />
        </label>
        <label>
          <span className="field-label">Kota, provinsi</span>
          <input className="input" value={p.city} onChange={(e) => set("city", e.target.value)} placeholder="Depok, Jawa Barat" autoComplete="address-level2" />
        </label>
        <label>
          <span className="field-label">Website / portofolio</span>
          <input className="input" value={p.website} onChange={(e) => set("website", e.target.value)} placeholder="namadomain.dev" inputMode="url" />
        </label>
        <label className="sm:col-span-2">
          <span className="field-label">LinkedIn</span>
          <input className="input" value={p.linkedin} onChange={(e) => set("linkedin", e.target.value)} placeholder="linkedin.com/in/username" inputMode="url" />
        </label>
        <label className="sm:col-span-2">
          <span className="field-label">
            Ringkasan profil{" "}
            <span style={{ color: words >= 35 && words <= 80 ? "#34d399" : words ? "#fbbf24" : "var(--faint)" }}>
              · {words} kata {words >= 35 && words <= 80 ? "(ideal)" : words ? "(target 35–80)" : ""}
            </span>
          </span>
          <textarea
            className="textarea"
            rows={4}
            value={p.summary}
            onChange={(e) => set("summary", e.target.value)}
            placeholder="2–3 kalimat: siapa kamu, pencapaian terukur, dan tujuan beasiswa."
          />
        </label>
      </div>

      <div className="mt-3 rounded-xl border p-3" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="field-label !mb-0">Foto (opsional)</div>
            <p className="text-[11px]" style={{ color: "var(--muted)" }}>
              PNG/JPG/WebP, maks 3 MB. Tidak semua beasiswa meminta foto.
            </p>
          </div>
          <div className="flex gap-2">
            {data.photo && (
              <button type="button" className="btn btn-danger" onClick={() => patch({ photo: null })}>
                <Trash2 size={13} /> Hapus
              </button>
            )}
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={13} /> {data.photo ? "Ganti" : "Unggah"}
            </button>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => onPhoto(e.target.files?.[0])} />
          </div>
        </div>
        {photoErr && <p className="mt-2 text-[11px] font-semibold text-rose-400">{photoErr}</p>}
        {data.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={data.photo} alt="Foto CV" className="mt-2 h-16 w-16 rounded-full object-cover" />
        )}
      </div>
    </SectionCard>
  );
}

type ItemField = "education" | "experience" | "orgs" | "achievements";

function ItemSection({
  data,
  patch,
  field,
  label,
  hint,
  icon,
}: {
  data: CVData;
  patch: Patch;
  field: ItemField;
  label: string;
  hint: string;
  icon: React.ReactNode;
}) {
  const items = data[field];
  const [open, setOpen] = useState<string | null>(null);

  const update = (id: string, p: Partial<Item>) => patch({ [field]: items.map((it) => (it.id === id ? { ...it, ...p } : it)) } as Partial<CVData>);
  const remove = (id: string) => patch({ [field]: items.filter((it) => it.id !== id) } as Partial<CVData>);
  const add = () => {
    const it = emptyItem();
    patch({ [field]: [...items, it] } as Partial<CVData>);
    setOpen(it.id);
  };
  const move = (id: string, dir: -1 | 1) => {
    const i = items.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    patch({ [field]: next } as Partial<CVData>);
  };

  return (
    <SectionCard
      title={label}
      subtitle={hint}
      icon={icon}
      action={
        <button type="button" className="btn btn-primary" onClick={add}>
          <Plus size={14} /> Tambah
        </button>
      }
    >
      {items.length === 0 && (
        <div className="rounded-xl border border-dashed p-6 text-center text-xs" style={{ borderColor: "var(--border-2)", color: "var(--muted)" }}>
          Belum ada data. Klik <b>Tambah</b> untuk menambahkan {label.toLowerCase()}.
        </div>
      )}
      <div className="space-y-2.5">
        {items.map((it, i) => {
          const isOpen = open === it.id;
          const issues = itemIssues(it);
          return (
            <div key={it.id}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left"
                style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}
                aria-expanded={isOpen}
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold">{it.title || "Entri baru"}</span>
                  <span className="block truncate text-[10px]" style={{ color: "var(--muted)" }}>
                    {it.org || "institusi"} {it.end ? `· ${it.start}${it.end ? `–${it.end}` : ""}` : ""}
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  {issues.length > 0 && (
                    <span className="chip" style={{ color: "#fbbf24", borderColor: "rgba(251,191,36,.4)" }}>
                      {issues.length} catatan
                    </span>
                  )}
                  <span className="text-[11px]" style={{ color: "var(--faint)" }}>
                    {isOpen ? "▲" : "▼"}
                  </span>
                </span>
              </button>
              {isOpen && (
                <div className="mt-2">
                  <ItemEditor
                    index={i}
                    kindLabel={label}
                    onRemove={() => remove(it.id)}
                    issues={issues}
                    moveUp={i > 0 ? () => move(it.id, -1) : undefined}
                    moveDown={i < items.length - 1 ? () => move(it.id, 1) : undefined}
                  >
                    <div className="grid gap-2 sm:grid-cols-2">
                      <label className="sm:col-span-2">
                        <span className="field-label">{field === "education" ? "Gelar / jenjang *" : "Posisi / judul *"}</span>
                        <input className="input" value={it.title} onChange={(e) => update(it.id, { title: e.target.value })} placeholder={field === "education" ? "S1 Ilmu Komputer" : "Asisten Peneliti"} />
                      </label>
                      <label>
                        <span className="field-label">{field === "education" ? "Institusi" : "Instansi / organisasi"}</span>
                        <input className="input" value={it.org} onChange={(e) => update(it.id, { org: e.target.value })} placeholder={field === "education" ? "Universitas Indonesia" : "BRIN"} />
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <label>
                          <span className="field-label">Mulai</span>
                          <input className="input" value={it.start} onChange={(e) => update(it.id, { start: e.target.value })} placeholder="2022" />
                        </label>
                        <label>
                          <span className="field-label">Selesai</span>
                          <input className="input" value={it.end} onChange={(e) => update(it.id, { end: e.target.value })} placeholder="2026 / Sekarang" />
                        </label>
                      </div>
                      <label className="sm:col-span-2">
                        <span className="field-label">Deskripsi pencapaian (satu baris = satu bullet)</span>
                        <textarea
                          className="textarea"
                          rows={3}
                          value={it.desc}
                          onChange={(e) => update(it.id, { desc: e.target.value })}
                          placeholder="Memimpin 15 anggota tim untuk…&#10;Meningkatkan partisipasi 40% lewat…"
                        />
                      </label>
                      <div className="sm:col-span-2">
                        <span className="field-label">Tag (maks 6)</span>
                        <TagInput tags={it.tags} onChange={(tags) => update(it.id, { tags })} />
                      </div>
                    </div>
                  </ItemEditor>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}

function SkillsSection({ data, patch }: { data: CVData; patch: Patch }) {
  const skills = data.skills;
  const langs = data.langs;

  const updateSkill = (id: string, p: Partial<Skill>) => patch({ skills: skills.map((s) => (s.id === id ? { ...s, ...p } : s)) });
  const updateLang = (id: string, p: Partial<Lang>) => patch({ langs: langs.map((l) => (l.id === id ? { ...l, ...p } : l)) });

  return (
    <div className="space-y-4">
      <SectionCard
        title="Keterampilan"
        subtitle="Teknis, soft skill, atau bahasa"
        icon={<Wrench size={15} />}
        action={
          <button type="button" className="btn btn-primary" onClick={() => patch({ skills: [...skills, emptySkill()] })}>
            <Plus size={14} /> Tambah
          </button>
        }
      >
        {skills.length === 0 && (
          <p className="rounded-xl border border-dashed p-5 text-center text-xs" style={{ borderColor: "var(--border-2)", color: "var(--muted)" }}>
            Tambahkan minimal 3 keterampilan yang relevan dengan beasiswa.
          </p>
        )}
        <div className="space-y-2">
          {skills.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center gap-2 rounded-xl border p-2.5 sm:flex-nowrap" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
              <input className="input w-full sm:flex-1" value={s.name} onChange={(e) => updateSkill(s.id, { name: e.target.value })} placeholder="Nama skill" aria-label="Nama skill" />
              <select className="select !w-[104px] sm:!w-[88px]" value={s.category} onChange={(e) => updateSkill(s.id, { category: e.target.value })} aria-label="Kategori skill">
                {["Teknis", "Soft", "Bahasa", "Lainnya"].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="flex flex-1 items-center gap-2 sm:flex-none">
                <input type="range" min={20} max={100} value={s.level} onChange={(e) => updateSkill(s.id, { level: Number(e.target.value) })} className="min-w-0 flex-1 accent-amber-400 sm:w-24 sm:flex-none" aria-label="Level skill" />
                <span className="w-8 text-right text-xs font-bold tabular-nums">{s.level}</span>
                <button type="button" className="btn btn-danger btn-icon !border-0 !bg-transparent !p-1" onClick={() => patch({ skills: skills.filter((x) => x.id !== s.id) })} aria-label="Hapus skill">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Kemampuan Bahasa"
        subtitle="Bahasa & level/skor"
        icon={<Languages size={15} />}
        action={
          <button type="button" className="btn btn-primary" onClick={() => patch({ langs: [...langs, emptyLang()] })}>
            <Plus size={14} /> Tambah
          </button>
        }
      >
        {langs.length === 0 && (
          <p className="rounded-xl border border-dashed p-5 text-center text-xs" style={{ borderColor: "var(--border-2)", color: "var(--muted)" }}>
            Sebutkan bahasa yang dikuasai, misal Inggris — IELTS 7.5.
          </p>
        )}
        <div className="space-y-2">
          {langs.map((l) => (
            <div key={l.id} className="grid grid-cols-12 gap-2 rounded-xl border p-2.5" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
              <input className="input col-span-6 sm:col-span-4" value={l.name} onChange={(e) => updateLang(l.id, { name: e.target.value })} placeholder="Inggris" aria-label="Bahasa" />
              <input className="input col-span-3 sm:col-span-4" value={l.level} onChange={(e) => updateLang(l.id, { level: e.target.value })} placeholder="Proficient" aria-label="Level" />
              <input className="input col-span-2 sm:col-span-3" value={l.score} onChange={(e) => updateLang(l.id, { score: e.target.value })} placeholder="IELTS 7.5" aria-label="Skor" />
              <button
                type="button"
                className="btn btn-danger btn-icon col-span-1 !border-0 !bg-transparent !p-1"
                onClick={() => patch({ langs: langs.filter((x) => x.id !== l.id) })}
                aria-label="Hapus bahasa"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="flex items-center gap-2 rounded-xl border p-3 text-[11px]" style={{ borderColor: "var(--border)", background: "var(--surface-2)", color: "var(--muted)" }}>
        <FileText size={14} /> Tips: sesuaikan skill dengan bidang beasiswa. Hindari mencantumkan terlalu banyak level persen; fokus pada yang terbukti.
      </div>
    </div>
  );
}
