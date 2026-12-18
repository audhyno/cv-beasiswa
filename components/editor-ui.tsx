"use client";

import { Minus, Plus, Trash2, GripVertical } from "lucide-react";
import { useState, type ReactNode } from "react";

export function SectionCard({
  title,
  subtitle,
  icon,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="card p-4 sm:p-5 fade-in">
      <header className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-400">{icon}</span>
          <div>
            <h2 className="text-sm font-bold">{title}</h2>
            {subtitle && (
              <p className="text-[11px]" style={{ color: "var(--muted)" }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

export function ItemEditor({
  index,
  kindLabel,
  children,
  onRemove,
  issues,
  moveUp,
  moveDown,
}: {
  index: number;
  kindLabel: string;
  children: ReactNode;
  onRemove: () => void;
  issues: { level: string; text: string }[];
  moveUp?: () => void;
  moveDown?: () => void;
}) {
  return (
    <div className="rounded-xl border p-3" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: "var(--faint)" }}>
          {kindLabel} {index + 1}
        </span>
        <div className="flex items-center gap-0.5">
          {moveUp && (
            <button type="button" onClick={moveUp} className="btn btn-icon !border-0 !bg-transparent !p-1" aria-label="Naikkan posisi">
              <Minus size={14} className="-rotate-90" />
            </button>
          )}
          {moveDown && (
            <button type="button" onClick={moveDown} className="btn btn-icon !border-0 !bg-transparent !p-1" aria-label="Turunkan posisi">
              <Plus size={14} className="-rotate-90" />
            </button>
          )}
          <button type="button" onClick={onRemove} className="btn btn-icon btn-danger !border-0 !bg-transparent !p-1" aria-label="Hapus entri ini">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <div className="space-y-2">{children}</div>
      {issues.length > 0 && (
        <ul className="mt-2 space-y-0.5">
          {issues.map((i, k) => (
            <li key={k} className={`text-[10px] font-semibold ${i.level === "error" ? "text-rose-400" : "text-amber-500"}`}>
              {i.level === "error" ? "● " : "○ "}
              {i.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TagInput({ tags, onChange }: { tags: string[]; onChange: (t: string[]) => void }) {
  const [val, setVal] = useState("");
  const add = () => {
    const v = val.trim();
    if (v && !tags.includes(v) && tags.length < 6) onChange([...tags, v]);
    setVal("");
  };
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
          <button type="button" onClick={() => onChange(tags.filter((x) => x !== t))} aria-label={`Hapus tag ${t}`} className="ml-1 opacity-80">
            ×
          </button>
        </span>
      ))}
      <input
        className="input !w-28 !py-1 !text-[11px]"
        placeholder="+ tag"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add();
          }
        }}
        onBlur={add}
        aria-label="Tambah tag"
      />
    </div>
  );
}
