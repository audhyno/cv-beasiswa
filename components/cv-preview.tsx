"use client";

import type { CVData, Item } from "@/lib/types";

function SectionTitle({ d, title, sub }: { d: CVData; title: string; sub: string }) {
  const c = d.accent;
  if (d.template === "modern") {
    return (
      <h2 className="mt-3.5 mb-1.5 flex items-baseline gap-2 border-b-2 pb-0.5 text-[10px] font-extrabold uppercase tracking-[0.09em]" style={{ color: c, borderColor: c }}>
        <span>{title}</span>
        <em className="ml-auto text-[7px] font-semibold not-italic opacity-60">{sub}</em>
      </h2>
    );
  }
  if (d.template === "compact") {
    return (
      <h2 className="mt-2.5 mb-1 text-[9px] font-extrabold uppercase tracking-[0.09em]" style={{ color: c }}>
        {title}
      </h2>
    );
  }
  return (
    <h2 className="mt-3.5 mb-1.5 flex items-center gap-2 border-b pb-0.5" style={{ borderColor: c }}>
      <span className="rounded-sm px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.09em] text-white" style={{ background: c }}>
        {title}
      </span>
      <em className="ml-auto text-[7px] font-normal uppercase tracking-wider text-slate-400">{sub}</em>
    </h2>
  );
}

function ItemView({ it, accent }: { it: Item; accent: string }) {
  const range = [it.start, it.end].filter(Boolean).join(" – ");
  const lines = it.desc.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (!it.title && !it.org && !lines.length) return null;
  return (
    <div className="mb-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <span className="text-[10.4px] font-bold text-slate-900">{it.title}</span>
          {it.org && <span className="text-[9.4px] font-medium text-slate-600"> · {it.org}</span>}
        </div>
        {range && (
          <span className="shrink-0 text-[8px] font-bold whitespace-nowrap" style={{ color: accent }}>
            {range}
          </span>
        )}
      </div>
      {lines.map((l, i) => (
        <p key={i} className="mt-0.5 text-[9.4px] leading-snug text-slate-700 whitespace-pre-wrap">
          {l}
        </p>
      ))}
      {it.tags.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {it.tags.map((t) => (
            <span key={t} className="rounded-sm bg-blue-50 px-1 py-px text-[7px] font-bold" style={{ color: accent }}>
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function CvPreview({ data, zoom }: { data: CVData; zoom: number }) {
  const d = data;
  const p = d.personal;
  const serif = d.template === "classic";
  const pad = d.template === "compact" ? 34 : d.template === "modern" ? 42 : 46;
  const scale = d.fontScale;

  const contact = [p.email, p.phone, p.city, p.website, p.linkedin].filter(Boolean);
  const skills = d.skills.filter((s) => s.name.trim());
  const langs = d.langs.filter((l) => l.name.trim());

  return (
    <div
      className="mx-auto origin-top"
      style={{
        width: 794,
        transform: `scale(${zoom})`,
        height: 1123 * zoom,
      }}
    >
      <div
        className="relative min-h-[1123px] w-[794px] overflow-hidden bg-white text-slate-800 shadow-2xl"
        style={{
          fontFamily: serif ? "Georgia, 'Times New Roman', serif" : "Inter, 'Segoe UI', Arial, sans-serif",
          fontSize: 10.2 * scale,
          lineHeight: 1.42,
        }}
      >
        <div style={{ padding: `${pad * 0.9}px ${pad}px ${pad}px` }}>
          <div
            className={`flex justify-between gap-5 pb-3 ${d.template === "modern" ? "items-center border-b-[2.5px]" : "items-start border-b-2 border-slate-800"}`}
            style={d.template === "modern" ? { borderColor: d.accent } : undefined}
          >
            <div>
              <h1 className="text-[25px] font-extrabold leading-none tracking-tight text-slate-900">{p.fullName || "Nama Lengkap"}</h1>
              {p.headline && (
                <div className="mt-1 text-[10.5px] font-semibold" style={{ color: d.accent }}>
                  {p.headline}
                </div>
              )}
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[8.5px] text-slate-600">
                {contact.map((c, i) => (
                  <span key={i} className="whitespace-nowrap">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            {d.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={d.photo} alt="Foto" className="h-[86px] w-[86px] shrink-0 rounded-full object-cover ring-1 ring-slate-300" />
            )}
          </div>

          {p.summary.trim() && (
            <p className="mt-2.5 text-[9.8px] leading-relaxed text-slate-700 whitespace-pre-wrap">{p.summary.trim()}</p>
          )}

          {d.education.length > 0 && (
            <>
              <SectionTitle d={d} title="Pendidikan" sub="Education" />
              {d.education.map((it) => (
                <ItemView key={it.id} it={it} accent={d.accent} />
              ))}
            </>
          )}

          {d.experience.length > 0 && (
            <>
              <SectionTitle d={d} title="Pengalaman" sub="Experience" />
              {d.experience.map((it) => (
                <ItemView key={it.id} it={it} accent={d.accent} />
              ))}
            </>
          )}

          {d.orgs.length > 0 && (
            <>
              <SectionTitle d={d} title="Organisasi" sub="Leadership" />
              {d.orgs.map((it) => (
                <ItemView key={it.id} it={it} accent={d.accent} />
              ))}
            </>
          )}

          {d.achievements.length > 0 && (
            <>
              <SectionTitle d={d} title="Prestasi & Penghargaan" sub="Achievements" />
              {d.achievements.map((it) => (
                <ItemView key={it.id} it={it} accent={d.accent} />
              ))}
            </>
          )}

          {skills.length > 0 && (
            <>
              <SectionTitle d={d} title="Keterampilan" sub="Skills" />
              {d.template === "classic" ? (
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <span key={s.id} className="inline-flex items-center gap-1 rounded border border-slate-200 px-1.5 py-0.5 text-[8.6px] font-semibold">
                      {s.name} <i className="text-[7.4px] font-extrabold not-italic" style={{ color: d.accent }}>{s.level}</i>
                    </span>
                  ))}
                </div>
              ) : (
                <div className="space-y-1">
                  {skills.map((s) => (
                    <div key={s.id} className="flex items-center gap-1.5 text-[9px]">
                      <b className="w-24 shrink-0 truncate font-semibold">{s.name}</b>
                      <div className="h-[4.5px] flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full" style={{ width: `${s.level}%`, background: d.accent }} />
                      </div>
                      <span className="w-6 text-right text-[7.5px] text-slate-500">{s.level}%</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {langs.length > 0 && (
            <>
              <SectionTitle d={d} title="Kemampuan Bahasa" sub="Languages" />
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[9.2px]">
                {langs.map((l) => (
                  <span key={l.id}>
                    <b className="font-semibold">{l.name}</b>
                    <span className="text-slate-600"> · {l.level}{l.score ? ` · ${l.score}` : ""}</span>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
