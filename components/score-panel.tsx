"use client";

import { CheckCircle2, CircleAlert, Info } from "lucide-react";
import type { CVData } from "@/lib/types";
import { scoreCV } from "@/lib/score";

export function ScorePanel({ data }: { data: CVData }) {
  const { checks, score } = scoreCV(data);
  const fails = checks.filter((c) => !c.ok).sort((a, b) => b.weight - a.weight);
  const passes = checks.filter((c) => c.ok);

  const ring = score >= 85 ? "#34d399" : score >= 65 ? "#fbbf24" : "#fb7185";

  return (
    <div className="space-y-4">
      <section className="card p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <div
            className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full"
            style={{ background: `conic-gradient(${ring} ${score * 3.6}deg, var(--surface-2) 0deg)` }}
            role="img"
            aria-label={`Skor kesiapan beasiswa ${score} dari 100`}
          >
            <div className="grid h-[78px] w-[78px] place-items-center rounded-full" style={{ background: "var(--bg)" }}>
              <div className="text-center">
                <div className="text-2xl font-extrabold leading-none tabular-nums">{score}</div>
                <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: "var(--faint)" }}>
                  /100
                </div>
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold">Skor Kesiapan Beasiswa</h2>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
              {score >= 85
                ? "Sangat kuat. Tinggal poles kecil dan sesuaikan dengan bidang beasiswa."
                : score >= 65
                  ? "Sudah bagus. Selesaikan catatan di bawah untuk menaikkan peluang lolos seleksi berkas."
                  : "Masih dasar. Lengkapi data kontak, pencapaian terukur, dan pengalaman."}
            </p>
          </div>
        </div>
      </section>

      {fails.length > 0 && (
        <section className="card p-4 sm:p-5">
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--faint)" }}>
            <CircleAlert size={13} /> Perbaiki ({fails.length})
          </h3>
          <ul className="space-y-2.5">
            {fails.map((c) => (
              <li key={c.id} className="rounded-xl border p-3" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{c.label}</span>
                  <span className="chip" style={{ fontSize: "10px" }}>
                    +{c.weight}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  {c.tip}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {passes.length > 0 && (
        <section className="card p-4 sm:p-5">
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--faint)" }}>
            <CheckCircle2 size={13} className="text-emerald-400" /> Sudah beres ({passes.length})
          </h3>
          <ul className="space-y-1">
            {passes.map((c) => (
              <li key={c.id} className="flex items-center gap-2 text-[11px]" style={{ color: "var(--muted)" }}>
                <CheckCircle2 size={12} className="shrink-0 text-emerald-400" />
                {c.label}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex items-start gap-2 rounded-xl border p-3 text-[11px] leading-relaxed" style={{ borderColor: "var(--border)", background: "var(--surface-2)", color: "var(--muted)" }}>
        <Info size={14} className="mt-0.5 shrink-0" />
        <span>
          Skor ini panduan umum seleksi berkas beasiswa (LPDP, DAAD, Chevening, Erasmus, dll). Tiap penyelenggara punya format sendiri — selalu cek pedoman resminya.
        </span>
      </section>
    </div>
  );
}
