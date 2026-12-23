"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  Eye,
  FileJson,
  FileText,
  GraduationCap,
  Gauge,
  Minus,
  MoreHorizontal,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";
import type { CVData } from "@/lib/types";
import { defaultCV, sampleCV } from "@/lib/types";
import { downloadJson, parseCV, readFile } from "@/lib/io";
import { renderCvHtml, TEMPLATES } from "@/lib/templates";
import { buildDocx } from "@/lib/docx";
import { Editor } from "@/components/editor";
import { CvPreview } from "@/components/cv-preview";
import { ScorePanel } from "@/components/score-panel";
import { PrintFrame } from "@/components/print-frame";
import { ThemeToggle } from "@/components/theme-toggle";

const STORE_KEY = "cv-beasiswa-v1";
const ACCENTS = ["#1f3a8a", "#0f766e", "#b91c1c", "#7c3aed", "#9a3412", "#111827", "#0369a1", "#a16207"];

type View = "edit" | "preview" | "score";

export default function Home() {
  const [data, setData] = useState<CVData>(() => defaultCV());
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(0.72);
  const [fitZoom, setFitZoom] = useState(1);
  const [view, setView] = useState<View>("edit");
  const [menu, setMenu] = useState(false);
  const [printHtml, setPrintHtml] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const importRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = parseCV(raw);
        if (parsed) setData(parsed);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch {
      /* quota */
    }
  }, [data, ready]);

  // Auto-fit pratinjau ke lebar container (mobile).
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const measure = () => {
      const el0 = previewRef.current;
      if (!el0) return;
      const w = el0.clientWidth;
      if (w <= 0) return;
      const cs = getComputedStyle(el0);
      const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      setFitZoom(Math.min(1, Math.max(0.32, (w - pad - 2) / 794)));
    };
    measure();
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [ready, view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  const patch = useCallback((p: Partial<CVData>) => setData((prev) => ({ ...prev, ...p })), []);

  const onImport = async (f: File | undefined) => {
    if (!f) return;
    try {
      const text = await readFile(f);
      const parsed = parseCV(text);
      if (!parsed) {
        notify("File JSON tidak valid");
        return;
      }
      setData(parsed);
      notify("Data impor berhasil");
    } catch {
      notify("Gagal membaca file");
    }
  };

  const exportDocx = async () => {
    try {
      const blob = await buildDocx(data);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `CV-${(data.personal.fullName || "beasiswa").toLowerCase().replace(/\s+/g, "-")}.docx`;
      a.click();
      URL.revokeObjectURL(url);
      notify("DOCX diunduh");
    } catch {
      notify("Gagal membuat DOCX");
    }
  };

  const resetAll = () => {
    if (!data.personal.fullName && !data.experience.length) return;
    if (window.confirm("Reset semua data CV?")) {
      setData(defaultCV());
      notify("CV direset");
    }
  };

  const openPrint = () => setPrintHtml(renderCvHtml(data));
  const name = data.personal.fullName.trim() || "Belum diisi";
  const isSample = useMemo(() => data.personal.fullName === sampleCV().personal.fullName, [data.personal.fullName]);
  const effectiveZoom = Math.min(zoom, fitZoom > 0 ? 1 : zoom);
  const clampZoom = (z: number) => Math.min(1.15, Math.max(fitZoom, z));

  const showPreview = () => {
    setView("preview");
    setZoom(1);
    requestAnimationFrame(() => previewRef.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <div className="min-h-dvh">
      <header
        className="no-print sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 78%, transparent)" }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[#1a1206]" style={{ background: "linear-gradient(135deg,#e2b14f,#d9a441)" }} aria-hidden="true">
              <GraduationCap size={18} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-tight">CV Beasiswa</div>
              <div className="truncate text-[10px]" style={{ color: "var(--muted)" }}>
                {name} · tersimpan di browser
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden flex-wrap items-center gap-2 md:flex">
              {!isSample && (
                <button type="button" className="btn" onClick={() => { setData(sampleCV()); notify("Contoh data dimuat"); }}>
                  <Sparkles size={14} /> Isi contoh
                </button>
              )}
              <button type="button" className="btn" onClick={resetAll}>
                <RotateCcw size={14} /> Reset
              </button>
              <button type="button" className="btn" onClick={() => importRef.current?.click()}>
                <Upload size={14} /> Impor
              </button>
              <button type="button" className="btn" onClick={() => { downloadJson(data); notify("JSON diunduh"); }}>
                <FileJson size={14} /> JSON
              </button>
              <button type="button" className="btn btn-blue" onClick={exportDocx}>
                <FileText size={14} /> DOCX
              </button>
              <button type="button" className="btn btn-primary" onClick={openPrint}>
                <Printer size={14} /> PDF
              </button>
            </div>

            <div className="relative md:hidden">
              <button
                type="button"
                className="btn btn-icon !rounded-xl !px-2.5"
                onClick={() => setMenu((m) => !m)}
                aria-haspopup="menu"
                aria-expanded={menu}
                aria-label="Menu lainnya"
              >
                <MoreHorizontal size={18} />
              </button>
              {menu && (
                <>
                  <button type="button" className="fixed inset-0 z-40 cursor-default" aria-label="Tutup menu" onClick={() => setMenu(false)} />
                  <div
                    role="menu"
                    className="card absolute right-0 top-[calc(100%+8px)] z-50 w-52 p-1.5 shadow-2xl"
                    style={{ background: "var(--bg-2)" }}
                  >
                    <MenuItem icon={<Sparkles size={14} />} label="Isi contoh" onClick={() => { setData(sampleCV()); setMenu(false); notify("Contoh data dimuat"); }} />
                    <MenuItem icon={<RotateCcw size={14} />} label="Reset" onClick={() => { setMenu(false); resetAll(); }} />
                    <MenuItem icon={<Upload size={14} />} label="Impor JSON" onClick={() => { setMenu(false); importRef.current?.click(); }} />
                    <MenuItem icon={<Download size={14} />} label="Ekspor JSON" onClick={() => { setMenu(false); downloadJson(data); notify("JSON diunduh"); }} />
                    <MenuItem icon={<FileText size={14} />} label="Ekspor DOCX" onClick={() => { setMenu(false); exportDocx(); }} />
                    <MenuItem icon={<Printer size={14} />} label="Cetak / PDF" onClick={() => { setMenu(false); openPrint(); }} />
                    <div className="border-t" style={{ borderColor: "var(--border)" }} />
                    <MenuItem icon={<Eye size={14} />} label="Pratinjau" onClick={() => { setMenu(false); showPreview(); }} />
                  </div>
                </>
              )}
            </div>

            <ThemeToggle />
          </div>
        </div>

        <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
      </header>

      <main className="mx-auto max-w-[1600px] px-3 pb-6 pt-4 sm:px-6 sm:pt-5">
        {/* Segmented view switch — mobile/tablet only */}
        <div
          className="no-print mb-3 flex rounded-xl border p-1 xl:hidden"
          style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}
          role="tablist"
          aria-label="Tampilan"
        >
          {(
            [
              ["edit", "Edit", Pencil],
              ["preview", "Pratinjau", Eye],
              ["score", "Skor", Gauge],
            ] as const
          ).map(([id, label, Icon]) => {
            const active = view === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => (id === "preview" ? showPreview() : setView(id))}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-xs font-bold transition"
                style={active ? { background: "linear-gradient(135deg,#e2b14f,#d9a441)", color: "#1a1206" } : { color: "var(--muted)" }}
              >
                <Icon size={14} /> {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(360px,430px)_minmax(0,1fr)_minmax(270px,310px)] xl:gap-5">
          <div className={`no-print min-w-0 ${view === "edit" ? "block" : "hidden"} xl:block`}>
            <Editor data={data} patch={patch} />
          </div>

          <div className={`min-w-0 ${view === "preview" ? "block" : "hidden"} xl:block`}>
            <div className="no-print card mb-3 flex flex-wrap items-center gap-2 p-2.5">
              <div className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-xl border p-0.5 sm:w-auto sm:flex-wrap" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => patch({ template: t.id as CVData["template"] })}
                    title={t.desc}
                    className="shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition sm:py-1"
                    style={data.template === t.id ? { background: "linear-gradient(135deg,#e2b14f,#d9a441)", color: "#1a1206" } : { color: "var(--muted)" }}
                    aria-pressed={data.template === t.id}
                  >
                    {t.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label="Warna aksen">
                {ACCENTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => patch({ accent: c })}
                    aria-label={`Aksen ${c}`}
                    aria-pressed={data.accent === c}
                    className="h-7 w-7 rounded-full border-2 transition sm:h-5 sm:w-5"
                    style={{ background: c, borderColor: data.accent === c ? "var(--text)" : "transparent" }}
                  />
                ))}
              </div>

              <label className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                <span>Skala</span>
                <input type="range" min={0.9} max={1.15} step={0.01} value={data.fontScale} onChange={(e) => patch({ fontScale: Number(e.target.value) })} className="w-16 accent-amber-400" aria-label="Skala font" />
              </label>

              <div className="ml-auto flex items-center gap-1">
                <button type="button" className="btn btn-icon !px-2 !py-1.5" onClick={() => setZoom((z) => +clampZoom(z - 0.08).toFixed(2))} aria-label="Perkecil pratinjau" disabled={zoom <= fitZoom}>
                  <Minus size={13} />
                </button>
                <span className="w-9 text-center text-[11px] font-bold tabular-nums">{Math.round(clampZoom(zoom) * 100)}%</span>
                <button type="button" className="btn btn-icon !px-2 !py-1.5" onClick={() => setZoom((z) => +clampZoom(z + 0.08).toFixed(2))} aria-label="Perbesar pratinjau" disabled={zoom >= 1.15}>
                  <Plus size={13} />
                </button>
              </div>

              <span className="w-full text-[10px] leading-snug" style={{ color: "var(--faint)" }}>
                <b style={{ color: "var(--muted)" }}>{TEMPLATES.find((t) => t.id === data.template)?.name}</b> — {TEMPLATES.find((t) => t.id === data.template)?.desc}
              </span>
            </div>

            <div ref={previewRef} className="card mini-scroll overflow-x-auto overflow-y-hidden p-3 sm:p-6" style={{ background: "var(--surface-2)" }}>
              <CvPreview data={data} zoom={Math.min(effectiveZoom, fitZoom)} />
            </div>
            <p className="no-print mt-2 flex items-center gap-1.5 text-[10px]" style={{ color: "var(--faint)" }}>
              <Eye size={11} /> A4 · pratinjau {Math.round(Math.min(effectiveZoom, fitZoom) * 100)}% · ekspor PDF lewat dialog cetak (Save as PDF)
            </p>
          </div>

          <aside className={`no-print ${view === "score" ? "block" : "hidden"} xl:block`}>
            <ScorePanel data={data} />
          </aside>
        </div>
      </main>

      <footer className="no-print mx-auto max-w-[1600px] px-3 pb-24 md:pb-8 text-center text-xs sm:px-6" style={{ color: "var(--muted)" }}>
        Dibuat oleh{" "}
        <a href="https://audhyno.vercel.app" className="underline underline-offset-2" target="_blank" rel="noopener">
          Dude Audhyno Danarto
        </a>
      </footer>

      {/* Bottom action bar — mobile only */}
      <div
        className="no-print safe-bottom fixed inset-x-0 bottom-0 z-40 border-t backdrop-blur-xl md:hidden"
        style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 85%, transparent)" }}
      >
        <div className="flex items-center gap-2 px-3 py-2.5">
          <button type="button" className="btn btn-blue flex-1" onClick={exportDocx}>
            <FileText size={15} /> DOCX
          </button>
          <button type="button" className="btn btn-primary flex-1" onClick={openPrint}>
            <Printer size={15} /> PDF
          </button>
          <button
            type="button"
            className="btn btn-icon !rounded-xl !px-2.5"
            onClick={() => (view === "edit" ? showPreview() : setView("edit"))}
            aria-label={view === "edit" ? "Lihat pratinjau" : "Kembali ke editor"}
          >
            {view === "edit" ? <Eye size={16} /> : <Pencil size={16} />}
          </button>
        </div>
      </div>

      <PrintFrame html={printHtml} onClose={() => setPrintHtml(null)} />

      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl md:bottom-5"
          style={{ borderColor: "var(--border-2)", background: "var(--bg-2)", color: "var(--text)" }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function MenuItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition hover:bg-white/5"
    >
      {icon}
      {label}
    </button>
  );
}
