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
  if (d.template === "elegant") {
    return (
      <h2 className="mt-3.5 mb-1.5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em]" style={{ color: c }}>
        <span className="h-px flex-1 bg-slate-300" />
        <span>{title}</span>
        <span className="h-px flex-1 bg-slate-300" />
      </h2>
    );
  }
  if (d.template === "minimal") {
    return (
      <h2 className="mt-4 mb-1.5 flex items-baseline gap-2 text-[8.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
        <span>{title}</span>
        <em className="ml-auto text-[7px] font-semibold not-italic tracking-[0.06em]" style={{ color: c }}>
          {sub}
        </em>
      </h2>
    );
  }
  if (d.template === "sidebar") {
    return (
      <h2 className="mt-3.5 mb-1.5 flex items-baseline gap-2 border-b-[1.5px] border-slate-200 pb-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em]" style={{ color: c }}>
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

function ItemView({ it, d }: { it: Item; d: CVData }) {
  const range = [it.start, it.end].filter(Boolean).join(" – ");
  const lines = it.desc.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (!it.title && !it.org && !lines.length) return null;
  const accent = d.accent;
  const minimal = d.template === "minimal";
  return (
    <div className="mb-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <span className={`text-[10.4px] text-slate-900 ${minimal ? "font-semibold" : "font-bold"}`}>{it.title}</span>
          {it.org && <span className="text-[9.4px] font-medium text-slate-600"> · {it.org}</span>}
        </div>
        {range && (
          <span className={`shrink-0 text-[8px] whitespace-nowrap ${minimal ? "font-medium tracking-tight text-slate-500" : "font-bold"}`} style={minimal ? undefined : { color: accent }}>
            {range}
          </span>
        )}
      </div>
      {lines.map((l, i) => (
        <p key={i} className={`mt-0.5 text-[9.4px] leading-snug text-slate-700 ${minimal ? "max-w-[96%]" : ""} whitespace-pre-wrap`}>
          {l}
        </p>
      ))}
      {it.tags.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {it.tags.map((t) => (
            <span key={t} className={`text-[7px] font-bold ${minimal ? "text-slate-500 underline decoration-slate-300 underline-offset-2" : "rounded-sm bg-blue-50 px-1 py-px"}`} style={minimal ? undefined : { color: accent }}>
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function SidebarLayout({ d, pad }: { d: CVData; pad: number }) {
  const p = d.personal;
  const skills = d.skills.filter((s) => s.name.trim());
  const langs = d.langs.filter((l) => l.name.trim());
  const contact = [p.email, p.phone, p.city, p.website, p.linkedin].filter(Boolean);

  const section = (title: string, items: Item[]) =>
    items.length ? (
      <>
        <SectionTitle d={d} title={title} sub="" />
        {items.map((it) => (
          <ItemView key={it.id} it={it} d={d} />
        ))}
      </>
    ) : null;

  return (
    <div className="relative flex min-h-[1123px] w-[794px] bg-white">
      <aside className="w-[248px] shrink-0 px-[26px] py-[38px] text-white" style={{ background: d.accent }}>
        {d.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.photo} alt="Foto" className="mx-auto mb-3.5 block h-[104px] w-[104px] rounded-full border-[3px] border-white/85 object-cover" />
        )}
        <div className="text-center text-[15px] font-extrabold leading-tight tracking-tight break-words">{p.fullName || "Nama Lengkap"}</div>
        {p.headline && <div className="mt-1.5 text-center text-[8.4px] leading-snug text-white/85">{p.headline}</div>}

        {contact.length > 0 && (
          <>
            <h3 className="mb-1.5 mt-[18px] border-b border-white/25 pb-[3px] text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/70">Kontak</h3>
            {contact.map((c, i) => (
              <div key={i} className="mb-[3px] text-[8.4px] leading-relaxed break-words text-white/90">
                {c}
              </div>
            ))}
          </>
        )}

        {skills.length > 0 && (
          <>
            <h3 className="mb-1.5 mt-[18px] border-b border-white/25 pb-[3px] text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/70">Keterampilan</h3>
            {skills.slice(0, 12).map((s) => (
              <div key={s.id} className="mb-[5px]">
                <div className="mb-[2px] flex justify-between text-[8.4px] font-semibold">
                  <span>{s.name}</span>
                  <i className="text-[7.4px] not-italic text-white/70">{s.level}%</i>
                </div>
                <div className="h-[3.5px] overflow-hidden rounded-full bg-white/25">
                  <div className="h-full rounded-full bg-white" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </>
        )}

        {langs.length > 0 && (
          <>
            <h3 className="mb-1.5 mt-[18px] border-b border-white/25 pb-[3px] text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/70">Bahasa</h3>
            {langs.map((l) => (
              <div key={l.id} className="mb-[3px] flex justify-between gap-1.5 text-[8.4px]">
                <span>{l.name}</span>
                <span className="text-white/70">
                  {l.level}
                  {l.score ? ` · ${l.score}` : ""}
                </span>
              </div>
            ))}
          </>
        )}
      </aside>

      <div className="min-w-0 flex-1 py-[38px] pl-[32px] pr-[34px]">
        <h1 className="text-[22px] font-extrabold leading-none tracking-tight text-slate-900">{p.fullName || "Nama Lengkap"}</h1>
        {p.headline && (
          <div className="mt-0.5 text-[9.6px] font-semibold" style={{ color: d.accent }}>
            {p.headline}
          </div>
        )}
        {p.summary.trim() && <p className="mt-2 whitespace-pre-wrap text-[9.4px] leading-relaxed text-slate-700">{p.summary.trim()}</p>}
        {section("Pendidikan", d.education)}
        {section("Pengalaman", d.experience)}
        {section("Organisasi", d.orgs)}
        {section("Prestasi & Penghargaan", d.achievements)}
        <div className="h-2" />
      </div>
      <span className="hidden" style={{ padding: pad }} />
    </div>
  );
}

export function CvPreview({ data, zoom }: { data: CVData; zoom: number }) {
  const d = data;
  const p = d.personal;
  const serif = d.template === "classic" || d.template === "elegant";
  const pad = d.template === "compact" ? 34 : d.template === "modern" ? 42 : 46;
  const scale = d.fontScale;
  const centered = d.template === "elegant";
  const minimal = d.template === "minimal";

  const contact = [p.email, p.phone, p.city, p.website, p.linkedin].filter(Boolean);
  const skills = d.skills.filter((s) => s.name.trim());
  const langs = d.langs.filter((l) => l.name.trim());

  return (
    <div className="mx-auto" style={{ width: 794 * zoom }}>
      <div
        className="min-h-[1123px] w-[794px] origin-top-left overflow-hidden bg-white text-slate-800 shadow-2xl"
        style={{
          zoom,
          fontFamily: serif ? "Georgia, 'Times New Roman', serif" : "Inter, 'Segoe UI', Arial, sans-serif",
          fontSize: 10.2 * scale,
          lineHeight: 1.42,
        }}
      >
        {d.template === "sidebar" ? (
          <SidebarLayout d={d} pad={pad * 0.9} />
        ) : (
          <div style={{ padding: `${pad * 0.9}px ${pad}px ${pad}px` }}>
            <div
              className={`flex justify-between gap-5 pb-3 ${
                centered
                  ? "flex-col items-center border-b-0 pb-1 text-center"
                  : d.template === "modern"
                    ? "items-center border-b-[2.5px]"
                    : minimal
                      ? "items-start border-b border-slate-200 pb-3.5"
                      : "items-start border-b-2 border-slate-800"
              }`}
              style={d.template === "modern" ? { borderColor: d.accent } : undefined}
            >
              {centered && d.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={d.photo} alt="Foto" className="mx-auto mb-2 h-[92px] w-[92px] rounded-full object-cover ring-1 ring-slate-300" />
              )}
              <div>
                <h1
                  className={`leading-none text-slate-900 ${
                    centered ? "text-[27px] font-semibold tracking-[0.04em]" : minimal ? "text-[23px] font-semibold tracking-tight" : "text-[25px] font-extrabold tracking-tight"
                  }`}
                >
                  {p.fullName || "Nama Lengkap"}
                </h1>
                {p.headline && (
                  <div className={`mt-1 text-[10.5px] font-semibold ${centered ? "" : "mt-1"}`} style={{ color: d.accent }}>
                    {p.headline}
                  </div>
                )}
                <div className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[8.5px] text-slate-600 ${centered ? "justify-center" : ""}`}>
                  {contact.map((c, i) => (
                    <span key={i} className="whitespace-nowrap">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              {!centered && d.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={d.photo} alt="Foto" className="h-[86px] w-[86px] shrink-0 rounded-full object-cover ring-1 ring-slate-300" />
              )}
            </div>

            {centered && <div className="mb-2.5 h-px w-full" style={{ background: d.accent, opacity: 0.45 }} />}

            {p.summary.trim() && (
              <p className={`mt-2.5 text-[9.8px] leading-relaxed text-slate-700 whitespace-pre-wrap ${centered ? "mx-auto max-w-[96%] text-center" : ""}`}>
                {p.summary.trim()}
              </p>
            )}

            {d.education.length > 0 && (
              <>
                <SectionTitle d={d} title="Pendidikan" sub="Education" />
                {d.education.map((it) => (
                  <ItemView key={it.id} it={it} d={d} />
                ))}
              </>
            )}

            {d.experience.length > 0 && (
              <>
                <SectionTitle d={d} title="Pengalaman" sub="Experience" />
                {d.experience.map((it) => (
                  <ItemView key={it.id} it={it} d={d} />
                ))}
              </>
            )}

            {d.orgs.length > 0 && (
              <>
                <SectionTitle d={d} title="Organisasi" sub="Leadership" />
                {d.orgs.map((it) => (
                  <ItemView key={it.id} it={it} d={d} />
                ))}
              </>
            )}

            {d.achievements.length > 0 && (
              <>
                <SectionTitle d={d} title="Prestasi & Penghargaan" sub="Achievements" />
                {d.achievements.map((it) => (
                  <ItemView key={it.id} it={it} d={d} />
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
                ) : minimal ? (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[9.2px] text-slate-700">
                    {skills.map((s) => (
                      <span key={s.id}>{s.name}</span>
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
                      <span className="text-slate-600">
                        {" "}
                        · {l.level}
                        {l.score ? ` · ${l.score}` : ""}
                      </span>
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
