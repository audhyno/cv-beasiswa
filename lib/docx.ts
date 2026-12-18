"use client";

import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
  ImageRun,
} from "docx";
import type { CVData, Item } from "./types";

function hex(c: string): string {
  return c.replace("#", "").toUpperCase();
}

function para(text: string, opts: { bold?: boolean; size?: number; color?: string; space?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; italics?: boolean } = {}) {
  return new Paragraph({
    alignment: opts.align,
    spacing: { after: opts.space ?? 40, line: 276 },
    children: [
      new TextRun({
        text,
        bold: opts.bold,
        italics: opts.italics,
        size: opts.size ?? 20,
        color: opts.color,
        font: "Calibri",
      }),
    ],
  });
}

function itemBlock(it: Item, accent: string): Paragraph[] {
  const range = [it.start, it.end].filter(Boolean).join(" – ");
  const head = new Paragraph({
    spacing: { before: 80, after: 20 },
    tabStops: [{ type: TabStopType.RIGHT, position: 9000 }],
    children: [
      new TextRun({ text: it.title, bold: true, size: 21, font: "Calibri", color: "14161C" }),
      ...(it.org ? [new TextRun({ text: ` · ${it.org}`, size: 20, font: "Calibri", color: "4B4F5C" })] : []),
      ...(range ? [new TextRun({ text: `\t${range}`, size: 17, bold: true, font: "Calibri", color: hex(accent) })] : []),
    ],
  });
  const out: Paragraph[] = [head];
  it.desc
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((line) => out.push(para(line, { size: 19, color: "333846", space: 20 })));
  if (it.tags.length) out.push(para(it.tags.join("  ·  "), { size: 16, color: hex(accent), space: 60 }));
  return out;
}

function sectionHead(title: string, accent: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "D8DBE4", space: 2 } },
    children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 20, color: hex(accent), characterSpacing: 30, font: "Calibri" })],
  });
}

export async function buildDocx(d: CVData): Promise<Blob> {
  const p = d.personal;
  const contact = [p.email, p.phone, p.city, p.website, p.linkedin].filter(Boolean).join("  |  ");
  const children: Paragraph[] = [];

  const headerChildren: (TextRun | ImageRun)[] = [
    new TextRun({ text: p.fullName || "Nama Lengkap", bold: true, size: 44, font: "Calibri", color: "14161C" }),
  ];
  children.push(
    new Paragraph({
      spacing: { after: 40 },
      children: headerChildren,
    })
  );
  if (p.headline) children.push(para(p.headline, { size: 22, bold: true, color: hex(d.accent), space: 40 }));
  if (contact) children.push(para(contact, { size: 17, color: "4B4F5C", space: 120 }));

  if (p.summary.trim()) {
    p.summary
      .trim()
      .split(/\n+/)
      .forEach((l) => children.push(para(l, { size: 19, color: "333846", space: 60 })));
  }

  const block = (title: string, items: Item[]) => {
    if (!items.length) return;
    children.push(sectionHead(title, d.accent));
    items.forEach((it) => itemBlock(it, d.accent).forEach((x) => children.push(x)));
  };

  block("Pendidikan", d.education);
  block("Pengalaman", d.experience);
  block("Organisasi & Kegiatan", d.orgs);
  block("Prestasi & Penghargaan", d.achievements);

  const skills = d.skills.filter((s) => s.name.trim());
  if (skills.length) {
    children.push(sectionHead("Keterampilan", d.accent));
    children.push(para(skills.map((s) => `${s.name} (${s.level}%)`).join("  ·  "), { size: 19, color: "333846", space: 60 }));
  }

  const langs = d.langs.filter((l) => l.name.trim());
  if (langs.length) {
    children.push(sectionHead("Kemampuan Bahasa", d.accent));
    children.push(
      para(
        langs.map((l) => `${l.name} — ${l.level}${l.score ? ` (${l.score})` : ""}`).join("  ·  "),
        { size: 19, color: "333846", space: 60 }
      )
    );
  }

  const doc = new Document({
    creator: p.fullName || "CV Beasiswa",
    title: `CV ${p.fullName || ""}`.trim(),
    styles: {
      default: {
        document: { run: { font: "Calibri", size: 20 } },
      },
    },
    sections: [
      {
        properties: {
          page: { margin: { top: 720, right: 780, bottom: 720, left: 780 } },
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}
