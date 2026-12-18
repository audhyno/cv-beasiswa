import type { CVData, Item } from "./types";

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
  return `<div class="item">
    <div class="item-head">
      <div class="item-left"><span class="title">${esc(it.title)}</span>${it.org ? `<span class="org"> · ${esc(it.org)}</span>` : ""}</div>
      ${range ? `<span class="date" style="color:${d.accent}">${esc(range)}</span>` : ""}
    </div>
    ${desc}${tagsHtml(it.tags, d.accent)}
  </div>`;
}

function css(d: CVData): string {
  const serif = d.template === "classic";
  const font = serif ? "'Georgia','Times New Roman',serif" : "'Inter','Segoe UI',Arial,sans-serif";
  const big = d.template === "compact" ? "22pt" : "25pt";
  const pad = d.template === "compact" ? "34px 40px 30px" : d.template === "modern" ? "42px 46px 38px" : "46px 52px 42px";
  const fs = (10.2 * d.fontScale).toFixed(2);
  return `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv-page{width:794px;min-height:1123px;background:#fff;color:#1b1d24;font-family:${font};font-size:${fs}pt;line-height:1.42;margin:0 auto}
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
@page{size:A4;margin:0}
@media print{.cv-page{width:210mm;min-height:297mm;margin:0}}
`;
}

export function renderCvHtml(d: CVData): string {
  const p = d.personal;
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

  const head = `<div class="cv-head${d.template === "modern" ? " modern" : ""}"${d.template === "modern" ? ` style="border-color:${d.accent}"` : ""}>
      <div>
        <h1>${esc(p.fullName || "Nama Lengkap")}</h1>
        ${p.headline ? `<div class="headline" style="color:${d.accent}">${esc(p.headline)}</div>` : ""}
        <div class="contact">${contact}</div>
      </div>
      ${d.photo ? `<img class="cv-photo" src="${d.photo}" alt=""/>` : ""}
    </div>`;

  const summary = p.summary.trim() ? `<div class="summary">${esc(p.summary.trim())}</div>` : "";

  const section = (title: string, sub: string, items: Item[]) =>
    items.length
      ? sectionTitle(d, title, sub) + items.map((it) => itemHtml(it, d)).join("")
      : "";

  const skills = d.skills.filter((s) => s.name.trim());
  const skillsHtml = skills.length
    ? sectionTitle(d, "Keterampilan", "Skills") +
      (d.template === "classic"
        ? `<div class="skills-grid">${skills.map((s) => `<span class="skill">${esc(s.name)} <i style="color:${d.accent}">${s.level}</i></span>`).join("")}</div>`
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
    <div class="cv-page"><div class="cv-inner">
      ${head}${summary}
      ${section("Pendidikan", "Education", d.education)}
      ${section("Pengalaman", "Experience", d.experience)}
      ${section("Organisasi", "Leadership", d.orgs)}
      ${section("Prestasi & Penghargaan", "Achievements", d.achievements)}
      ${skillsHtml}${langsHtml}
    </div></div>
  </body></html>`;
}
