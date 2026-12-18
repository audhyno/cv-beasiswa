import type { CVData, Item } from "./types";

export type TemplateMeta = { id: string; name: string; desc: string };

export const TEMPLATES: TemplateMeta[] = [
  { id: "classic", name: "Classic", desc: "Serif formal, paling aman untuk beasiswa pemerintah" },
  { id: "modern", name: "Modern", desc: "Sans bersih dengan aksen warna tegas" },
  { id: "compact", name: "Compact", desc: "Padat, muat banyak pengalaman di 1 halaman" },
  { id: "elegant", name: "Elegant", desc: "Nama besar di tengah, garis tipis, kesan akademik" },
  { id: "sidebar", name: "Sidebar", desc: "Kolom samping berwarna untuk kontak & skill" },
  { id: "minimal", name: "Minimal", desc: "Tipografi saja, tanpa garis, sangat bersih" },
];

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function tagsHtml(tags: string[], accent: string): string {
  if (!tags.length) return "";
  return `<div class="tags">${tags.map((t) => `<span style="color:${accent}">${esc(t)}</span>`).join("")}</div>`;
}

function sectionTitle(d: CVData, title: string, sub: string): string {
  const c = d.accent;
  if (d.template === "modern") {
    return `<h2 class="sec modern" style="color:${c};border-color:${c}"><span>${esc(title)}</span><em>${esc(sub)}</em></h2>`;
  }
  if (d.template === "compact") {
    return `<h2 class="sec compact" style="color:${c}">${esc(title)}</h2>`;
  }
  if (d.template === "elegant") {
    return `<h2 class="sec elegant" style="color:${c}"><span>${esc(title)}</span></h2>`;
  }
  if (d.template === "minimal") {
    return `<h2 class="sec minimal"><span>${esc(title)}</span><em style="color:${c}">${esc(sub)}</em></h2>`;
  }
  if (d.template === "sidebar") {
    return `<h2 class="sec sidebar" style="color:${c}"><span>${esc(title)}</span></h2>`;
  }
  return `<h2 class="sec classic" style="border-color:${c};color:${c}"><span style="background:${c}">${esc(title)}</span><em>${esc(sub)}</em></h2>`;
}

function itemHtml(it: Item, d: CVData): string {
  const range = [it.start, it.end].filter(Boolean).join(" – ");
  const desc = it.desc
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `<p class="desc">${esc(l)}</p>`)
    .join("");
  const date = range
    ? d.template === "minimal"
      ? `<span class="date minimal-date">${esc(range)}</span>`
      : `<span class="date" style="color:${d.accent}">${esc(range)}</span>`
    : "";
  return `<div class="item">
    <div class="item-head">
      <div class="item-left"><span class="title">${esc(it.title)}</span>${it.org ? `<span class="org"> · ${esc(it.org)}</span>` : ""}</div>
      ${date}
    </div>
    ${desc}${tagsHtml(it.tags, d.accent)}
  </div>`;
}

function css(d: CVData): string {
  const serif = d.template === "classic" || d.template === "elegant";
  const font = serif
    ? "'Georgia','Times New Roman',serif"
    : d.template === "minimal"
      ? "'Inter','Segoe UI',Arial,sans-serif"
      : "'Inter','Segoe UI',Arial,sans-serif";
  const big = d.template === "compact" ? "22pt" : d.template === "elegant" ? "27pt" : d.template === "minimal" ? "23pt" : "25pt";
  const pad = d.template === "compact" ? "34px 40px 30px" : d.template === "modern" ? "42px 46px 38px" : "46px 52px 42px";
  const fs = (10.2 * d.fontScale).toFixed(2);
  return `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv-page{width:794px;min-height:1123px;background:#fff;color:#1b1d24;font-family:${font};font-size:${fs}pt;line-height:1.42;margin:0 auto;position:relative;overflow:hidden}
.cv-inner{padding:${pad}}
h1{font-size:${big};line-height:1.05;letter-spacing:-0.02em;font-weight:800;color:#14161c;font-family:${font}}
.headline{font-size:10.6pt;font-weight:600;margin-top:3pt}
.contact{display:flex;flex-wrap:wrap;gap:3pt 12pt;margin-top:9pt;font-size:8.6pt;color:#4b4f5c}
.contact span{white-space:nowrap}
.cv-head{display:flex;justify-content:space-between;gap:18pt;align-items:flex-start;padding-bottom:12pt;margin-bottom:11pt;border-bottom:2.2pt solid #14161c}
.cv-head.modern{align-items:center;border-bottom-width:2.6pt}
.cv-photo{width:88px;height:88px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2.5pt solid #fff;box-shadow:0 0 0 1pt #d8dbe4}
.summary{font-size:9.9pt;color:#333846;margin-bottom:3pt;white-space:pre-wrap}
.sec{font-size:10.2pt;text-transform:uppercase;letter-spacing:.09em;font-weight:800;margin:12pt 0 5pt;break-after:avoid}
.sec.classic{display:flex;align-items:center;gap:8pt;border-bottom:1pt solid #d8dbe4;padding-bottom:2pt}
.sec.classic span{color:#fff;padding:1.5pt 6pt;border-radius:2pt;font-size:9.4pt}
.sec.classic em{font-style:normal;font-size:7.6pt;color:#8a8d99;letter-spacing:.05em;margin-left:auto}
.sec.modern{display:flex;align-items:baseline;gap:8pt;border-bottom:2pt solid;padding-bottom:2.5pt}
.sec.modern em{font-style:normal;font-size:7.6pt;color:#8a8d99;letter-spacing:.04em;margin-left:auto;font-weight:600}
.sec.compact{font-size:9.4pt;margin:9pt 0 3pt}
.item{margin-bottom:6.5pt;break-inside:avoid}
.item-head{display:flex;justify-content:space-between;gap:10pt;align-items:baseline}
.item-left{min-width:0}
.title{font-weight:700;font-size:10.4pt;color:#14161c}
.org{font-weight:500;color:#4b4f5c;font-size:9.6pt}
.date{font-size:8.3pt;font-weight:700;white-space:nowrap;flex-shrink:0}
.desc{font-size:9.6pt;color:#333846;margin-top:1.5pt;white-space:pre-wrap}
.tags{display:flex;flex-wrap:wrap;gap:3pt;margin-top:3pt}
.tags span{font-size:7.4pt;font-weight:700;background:#eef2fb;padding:.5pt 4pt;border-radius:2pt}
.skills-grid{display:flex;flex-wrap:wrap;gap:4pt 5pt}
.skill{display:inline-flex;align-items:center;gap:4pt;font-size:8.8pt;font-weight:600;border:1pt solid #dfe2ea;border-radius:3pt;padding:2pt 6pt}
.skill i{font-style:normal;font-weight:800;font-size:7.6pt}
.bar-skill{display:flex;align-items:center;gap:6pt;font-size:9.2pt;margin-bottom:2.5pt;break-inside:avoid}
.bar-skill b{font-weight:600;min-width:96pt}
.bar-skill .track{flex:1;height:4.5pt;border-radius:3pt;background:#eef0f5;overflow:hidden}
.bar-skill .fill{height:100%;border-radius:3pt}
.bar-skill .pct{font-size:7.6pt;color:#6a6e7c;width:24pt;text-align:right}
.langs{display:flex;flex-wrap:wrap;gap:4pt 16pt;font-size:9.2pt}
.langs b{font-weight:600}
.langs span{color:#5a5e6c;font-size:8.4pt}

/* Elegant */
.cv-head.elegant{flex-direction:column;align-items:center;text-align:center;border-bottom:0;padding-bottom:6pt;margin-bottom:4pt}
.cv-head.elegant .contact{justify-content:center}
.cv-head.elegant .cv-photo{width:92px;height:92px;margin:0 auto 8pt}
.cv-head.elegant h1{letter-spacing:.04em;font-weight:600}
.elegant-rule{height:1pt;background:#c8ccd8;margin:0 auto 10pt;width:100%}
.sec.elegant{display:flex;align-items:center;gap:9pt;margin:14pt 0 6pt}
.sec.elegant::before,.sec.elegant::after{content:"";height:1pt;background:#d5d9e4;flex:1}
.sec.elegant span{font-size:9.4pt;letter-spacing:.16em;font-weight:700}
.cv-page.elegant .item-head .title{letter-spacing:.005em}
.cv-page.elegant .summary{text-align:center;margin:0 auto 4pt;max-width:96%}

/* Minimal */
.sec.minimal{display:flex;align-items:baseline;gap:8pt;font-size:8.8pt;letter-spacing:.14em;color:#8a8d99;font-weight:700;margin:16pt 0 7pt}
.sec.minimal em{font-style:normal;font-size:7.4pt;letter-spacing:.06em;font-weight:600;margin-left:auto;opacity:.8}
.cv-head.minimal{border-bottom:1px solid #e3e6ee;padding-bottom:14pt;margin-bottom:8pt}
.cv-page.minimal h1{font-weight:600;letter-spacing:-0.03em}
.cv-page.minimal .item-head .title{font-weight:600}
.minimal-date{font-weight:500;font-size:8.2pt;color:#6b7082;letter-spacing:.02em}
.cv-page.minimal .tags span{background:transparent;padding:0;border-bottom:1px solid #e3e6ee;border-radius:0}
.cv-page.minimal .desc{max-width:96%}

/* Sidebar */
.cv-page.sidebar{padding:0}
.cv-sidebar{position:absolute;left:0;top:0;bottom:0;width:248px;padding:38px 26px;color:#fff;background:${d.accent}}
.cv-sidebar .sb-photo{width:104px;height:104px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;border:3px solid rgba(255,255,255,.85)}
.cv-sb-name{font-size:15pt;font-weight:800;line-height:1.1;text-align:center;letter-spacing:-0.01em;word-break:break-word}
.cv-sidebar h3{font-size:8pt;text-transform:uppercase;letter-spacing:.14em;font-weight:800;margin:18pt 0 6pt;opacity:.72;border-bottom:1px solid rgba(255,255,255,.25);padding-bottom:3pt}
.cv-sidebar .sb-line{font-size:8.4pt;line-height:1.5;color:rgba(255,255,255,.93);margin-bottom:3pt;word-break:break-word}
.cv-sidebar .sb-skill{margin-bottom:5pt}
.cv-sidebar .sb-skill .row{display:flex;justify-content:space-between;font-size:8.4pt;font-weight:600;margin-bottom:2pt}
.cv-sidebar .sb-skill .row i{font-style:normal;opacity:.75;font-size:7.4pt}
.cv-sidebar .sb-skill .track{height:3.5pt;background:rgba(255,255,255,.25);border-radius:3pt;overflow:hidden}
.cv-sidebar .sb-skill .fill{height:100%;background:#fff;border-radius:3pt}
.cv-sidebar .sb-lang{display:flex;justify-content:space-between;gap:6pt;font-size:8.4pt;margin-bottom:3pt}
.cv-sidebar .sb-lang span:last-child{opacity:.75}
.cv-main{margin-left:248px;padding:38px 34px 34px 32px}
.cv-main h1{font-size:22pt;font-weight:800;letter-spacing:-0.02em}
.cv-main .headline{font-size:9.6pt;font-weight:600;margin-top:2pt}
.cv-main .summary{font-size:9.4pt;margin-top:8pt}
.cv-main .sec.sidebar{display:flex;align-items:baseline;gap:8pt;font-size:9.4pt;letter-spacing:.12em;border-bottom:1.5pt solid #e3e6ee;padding-bottom:2.5pt;margin:14pt 0 6pt}
.cv-main .title{font-size:10pt}
.cv-main .desc{font-size:9.3pt}
.cv-main .item{margin-bottom:7pt}
.cv-main .tags span{background:#f1f3f8}

@page{size:A4;margin:0}
@media print{.cv-page{width:210mm;min-height:297mm;margin:0}}
`;
}

function sidebarHtml(d: CVData): string {
  const p = d.personal;
  const skills = d.skills.filter((s) => s.name.trim());
  const langs = d.langs.filter((l) => l.name.trim());

  const contact = [
    p.email && `<div class="sb-line">${esc(p.email)}</div>`,
    p.phone && `<div class="sb-line">${esc(p.phone)}</div>`,
    p.city && `<div class="sb-line">${esc(p.city)}</div>`,
    p.website && `<div class="sb-line">${esc(p.website)}</div>`,
    p.linkedin && `<div class="sb-line">${esc(p.linkedin)}</div>`,
  ]
    .filter(Boolean)
    .join("");

  const side = `<aside class="cv-sidebar">
    ${d.photo ? `<img class="sb-photo" src="${d.photo}" alt=""/>` : ""}
    <div class="cv-sb-name">${esc(p.fullName || "Nama Lengkap")}</div>
    ${p.headline ? `<div class="sb-line" style="text-align:center;margin-top:6px;opacity:.85">${esc(p.headline)}</div>` : ""}
    ${contact ? `<h3>Kontak</h3>${contact}` : ""}
    ${
      skills
        ? `<h3>Keterampilan</h3>${skills
            .slice(0, 12)
            .map(
              (s) =>
                `<div class="sb-skill"><div class="row"><span>${esc(s.name)}</span><i>${s.level}%</i></div><div class="track"><div class="fill" style="width:${s.level}%"></div></div></div>`
            )
            .join("")}`
        : ""
    }
    ${
      langs
        ? `<h3>Bahasa</h3>${langs
            .map((l) => `<div class="sb-lang"><span>${esc(l.name)}</span><span>${esc(l.level)}${l.score ? ` · ${esc(l.score)}` : ""}</span></div>`)
            .join("")}`
        : ""
    }
  </aside>`;

  const section = (title: string, items: Item[]) =>
    items.length ? sectionTitle(d, title, "") + items.map((it) => itemHtml(it, d)).join("") : "";

  const main = `<div class="cv-main">
    <h1>${esc(p.fullName || "Nama Lengkap")}</h1>
    ${p.headline ? `<div class="headline" style="color:${d.accent}">${esc(p.headline)}</div>` : ""}
    ${p.summary.trim() ? `<div class="summary">${esc(p.summary.trim())}</div>` : ""}
    ${section("Pendidikan", d.education)}
    ${section("Pengalaman", d.experience)}
    ${section("Organisasi", d.orgs)}
    ${section("Prestasi & Penghargaan", d.achievements)}
  </div>`;

  return `<div class="cv-page sidebar">${side}${main}</div>`;
}

export function renderCvHtml(d: CVData): string {
  if (d.template === "sidebar") {
    return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><style>${css(d)}</style></head><body>${sidebarHtml(d)}</body></html>`;
  }

  const p = d.personal;
  const centered = d.template === "elegant";
  const contact = [
    p.email && `✉ ${esc(p.email)}`,
    p.phone && `☎ ${esc(p.phone)}`,
    p.city && `⌖ ${esc(p.city)}`,
    p.website && `⌘ ${esc(p.website)}`,
    p.linkedin && `in ${esc(p.linkedin)}`,
  ]
    .filter(Boolean)
    .map((x) => `<span>${x}</span>`)
    .join("");

  const headClass = centered ? "cv-head elegant" : d.template === "modern" ? "cv-head modern" : d.template === "minimal" ? "cv-head minimal" : "cv-head";
  const head = `<div class="${headClass}"${d.template === "modern" ? ` style="border-color:${d.accent}"` : ""}>
      ${d.photo ? `<img class="cv-photo" src="${d.photo}" alt=""/>` : ""}
      <div>
        <h1>${esc(p.fullName || "Nama Lengkap")}</h1>
        ${p.headline ? `<div class="headline" style="color:${d.accent}">${esc(p.headline)}</div>` : ""}
        <div class="contact">${contact}</div>
      </div>
    </div>
    ${centered ? `<div class="elegant-rule" style="background:${d.accent};opacity:.45"></div>` : ""}`;

  const summary = p.summary.trim() ? `<div class="summary">${esc(p.summary.trim())}</div>` : "";

  const section = (title: string, sub: string, items: Item[]) =>
    items.length ? sectionTitle(d, title, sub) + items.map((it) => itemHtml(it, d)).join("") : "";

  const skills = d.skills.filter((s) => s.name.trim());
  const skillsHtml = skills.length
    ? sectionTitle(d, "Keterampilan", "Skills") +
      (d.template === "classic"
        ? `<div class="skills-grid">${skills.map((s) => `<span class="skill">${esc(s.name)} <i style="color:${d.accent}">${s.level}</i></span>`).join("")}</div>`
        : d.template === "minimal"
          ? `<div class="langs">${skills.map((s) => `<span>${esc(s.name)}</span>`).join("")}</div>`
          : `<div>${skills
              .slice(0, 12)
              .map(
                (s) =>
                  `<div class="bar-skill"><b>${esc(s.name)}</b><div class="track"><div class="fill" style="width:${s.level}%;background:${d.accent}"></div></div><span class="pct">${s.level}%</span></div>`
              )
              .join("")}</div>`)
    : "";

  const langs = d.langs.filter((l) => l.name.trim());
  const langsHtml = langs.length
    ? sectionTitle(d, "Kemampuan Bahasa", "Languages") +
      `<div class="langs">${langs
        .map((l) => `<span><b>${esc(l.name)}</b> · ${esc(l.level)}${l.score ? ` · ${esc(l.score)}` : ""}</span>`)
        .join("")}</div>`
    : "";

  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><style>${css(d)}</style></head><body>
    <div class="cv-page ${d.template}"><div class="cv-inner">
      ${head}${summary}
      ${section("Pendidikan", "Education", d.education)}
      ${section("Pengalaman", "Experience", d.experience)}
      ${section("Organisasi", "Leadership", d.orgs)}
      ${section("Prestasi & Penghargaan", "Achievements", d.achievements)}
      ${skillsHtml}${langsHtml}
    </div></div>
  </body></html>`;
}
