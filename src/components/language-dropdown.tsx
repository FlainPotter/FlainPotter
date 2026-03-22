"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Locale, localeOptions } from "@/lib/site-content";

type Props = {
  locale: Locale;
  onChange: (locale: Locale) => void;
  label: string;
  variant?: "top" | "detail";
};

export function LanguageDropdown({ locale, onChange, label, variant = "top" }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const current = localeOptions.find((o) => o.value === locale);

  return (
    <div
      ref={rootRef}
      className={`lang-dropdown ${variant === "detail" ? "lang-dropdown--detail" : ""}`}
    >
      <span className="lang-dropdown__label">{label}</span>
      <button
        type="button"
        className="lang-dropdown__trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={15} strokeWidth={1.75} className="lang-dropdown__globe" aria-hidden />
        <span className="lang-dropdown__value">{current?.label ?? locale}</span>
        <ChevronDown
          size={14}
          strokeWidth={2}
          className={`lang-dropdown__chev ${open ? "lang-dropdown__chev--open" : ""}`}
          aria-hidden
        />
      </button>
      {open && (
        <ul className="lang-dropdown__menu" role="listbox">
          {localeOptions.map((opt) => (
            <li key={opt.value} role="option" aria-selected={opt.value === locale}>
              <button
                type="button"
                className={`lang-dropdown__opt ${opt.value === locale ? "lang-dropdown__opt--active" : ""}`}
                onClick={() => {
                  onChange(opt.value as Locale);
                  setOpen(false);
                }}
              >
                <span>{opt.label}</span>
                {opt.value === locale && <Check size={14} strokeWidth={2.5} className="lang-dropdown__check" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
