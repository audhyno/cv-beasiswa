"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  Eye,
  FileJson,
  FileText,
  GraduationCap,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";
import type { CVData } from "@/lib/types";
import { defaultCV, sampleCV } from "@/lib/types";
import { downloadJson, parseCV, readFile } from "@/lib/io";
import { renderCvHtml } from "@/lib/templates";
import { buildDocx } from "@/lib/docx";
import { Editor } from "@/components/editor";
import { CvPreview } from "@/components/cv-preview";
import { ScorePanel } from "@/components/score-panel";
import { PrintFrame } from "@/components/print-frame";
import { ThemeToggle } from "@/components/theme-toggle";

const STORE_KEY = "cv-beasiswa-v1";
const ACCENTS = ["#1f3a8a", "#0f766e", "#b91c1c", "#7c3aed", "#9a3412", "#111827", "#0369a1", "#a16207"];
const TEMPLATES: { id: CVData["template"]; label: string }[] = [
  { id: "classic", label: "Classic" },
  { id: "modern", label: "Modern" },
  { id: "compact", label: "Compact" },
];

export default function Home() {
  const [data, setData] = useState<CVData>(() => defaultCV());
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(0.72);
  const [printHtml, setPrintHtml] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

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

  const openPrint = () => setPrintHtml(renderCvHtml(data));
  const name = data.personal.fullName.trim() || "Belum diisi";

  const isSample = useMemo(() => data.personal.fullName === sampleCV().personal.fullName, [data.personal.fullName]);

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b backdrop-blur-xl" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 75%, transparent)" }}>
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl text-[#1a1206]" style={{ background: "linear-gradient(135deg,#e2b14f,#d9a441)" }} aria-hidden="true">
              <GraduationCap size={18} />
            </span>
            <div>
              <div className="text-sm font-extrabold tracking-tight">CV Beasiswa</div>
              <div className="text-[10px]" style={{ color: "var(--muted)" }}>
                {name} · tersimpan otomatis di browser
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isSample && (
              <button type="button" className="btn" onClick={() => { setData(sampleCV()); notify("Contoh data dimuat"); }}>
                <Sparkles size={14} /> Isi contoh
              </button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (!data.personal.fullName && !data.experience.length) {
                  setData(defaultCV());
                  return;
                }
                if (window.confirm("Reset semua data CV?")) {
                  setData(defaultCV());
                  notify("CV direset");
                }
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button type="button" className="btn" onClick={() => importRef.current?.click()}>
              <Upload size={14} /> Impor
            </button>
            <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
            <button type="button" className="btn" onClick={() => { downloadJson(data); notify("JSON diunduh"); }}>
              <FileJson size={14} /> JSON
            </button>
            <button type="button" className="btn btn-blue" onClick={exportDocx}>
              <FileText size={14} /> DOCX
            </button>
            <button type="button" className="btn btn-primary" onClick={openPrint}>
              <Printer size={14} /> PDF
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6">
        <div className="grid gap-5 xl:grid-cols-[minmax(360px,430px)_minmax(0,1fr)_minmax(270px,310px)]">
          <div className="no-print">
            <Editor data={data} patch={patch} />
          </div>

          <div className="min-w-0">
            <div className="no-print card mb-3 flex flex-wrap items-center gap-2 p-2.5">
              <div className="flex rounded-xl border p-0.5" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => patch({ template: t.id })}
                    className="rounded-lg px-2.5 py-1 text-[11px] font-bold transition"
                    style={data.template === t.id ? { background: "linear-gradient(135deg,#e2b14f,#d9a441)", color: "#1a1206" } : { color: "var(--muted)" }}
                    aria-pressed={data.template === t.id}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="Warna aksen">
                {ACCENTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => patch({ accent: c })}
                    aria-label={`Aksen ${c}`}
                    aria-pressed={data.accent === c}
                    className="h-5 w-5 rounded-full border-2 transition"
                    style={{ background: c, borderColor: data.accent === c ? "var(--text)" : "transparent" }}
                  />
                ))}
              </div>

              <label className="flex items-center gap-1 text-[11px]" style={{ color: "var(--muted)" }}>
                <span>Skala</span>
                <input type="range" min={0.9} max={1.15} step={0.01} value={data.fontScale} onChange={(e) => patch({ fontScale: Number(e.target.value) })} className="w-16 accent-amber-400" aria-label="Skala font" />
              </label>

              <div className="ml-auto flex items-center gap-1">
                <button type="button" className="btn !px-2 !py-1.5" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.08).toFixed(2)))} aria-label="Perkecil pratinjau">
                  <Minus size={13} />
                </button>
                <span className="w-10 text-center text-[11px] font-bold tabular-nums">{Math.round(zoom * 100)}%</span>
                <button type="button" className="btn !px-2 !py-1.5" onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.08).toFixed(2)))} aria-label="Perbesar pratinjau">
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <div className="card mini-scroll overflow-auto p-4 sm:p-6" style={{ background: "var(--surface-2)" }}>
              <CvPreview data={data} zoom={zoom} />
            </div>
            <p className="no-print mt-2 flex items-center gap-1.5 text-[10px]" style={{ color: "var(--faint)" }}>
              <Eye size={11} /> A4 · pratinjau skala {Math.round(zoom * 100)}% · ekspor PDF lewat dialog cetak browser (Save as PDF)
            </p>
          </div>

          <aside className="no-print">
            <ScorePanel data={data} />
          </aside>
        </div>
      </main>

      <PrintFrame html={printHtml} onClose={() => setPrintHtml(null)} />

      {toast && (
        <div role="status" className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl" style={{ borderColor: "var(--border-2)", background: "var(--bg-2)", color: "var(--text)" }}>
          {toast}
        </div>
      )}
    </>
  );
}
