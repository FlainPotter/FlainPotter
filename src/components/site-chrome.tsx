"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Locale, SectionId, localeContent, localeOptions } from "@/lib/site-content";
import { resolveLocalePack, SiteOverrides, LocaleOverride } from "@/lib/site-overrides";

export function SiteChrome() {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "zh";
    const value = window.localStorage.getItem("site-locale") as Locale | null;
    return value && localeContent[value] ? value : "zh";
  });
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const value = window.localStorage.getItem("site-theme");
    return value === "light" || value === "dark" ? value : "dark";
  });
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const content = useMemo(() => resolveLocalePack(locale, overrides), [locale, overrides]);
  const routeSection = useMemo(() => {
    if (!pathname.startsWith("/detail/")) return null;
    const section = pathname.split("/")[2] as SectionId | undefined;
    if (section && ["home", "profile", "portfolio", "gallery", "guestbook", "hidden"].includes(section)) {
      return section;
    }
    return null;
  }, [pathname]);

  useEffect(() => {
    fetch("/api/site-data")
      .then((res) => res.json())
      .then((data) => {
        const ov: SiteOverrides = {};
        for (const row of (data.overrides ?? []) as { locale: string; data: LocaleOverride }[]) {
          ov[row.locale as Locale] = row.data;
        }
        setOverrides(ov);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    window.localStorage.setItem("site-locale", locale);
    window.dispatchEvent(new CustomEvent("site-locale-changed", { detail: locale }));
  }, [locale]);

  useEffect(() => {
    window.localStorage.setItem("site-theme", theme);
    document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new CustomEvent("site-theme-changed", { detail: theme }));
  }, [theme]);

  useEffect(() => {
    const onActiveSection = (event: Event) => {
      const custom = event as CustomEvent<string>;
      const next = custom.detail as SectionId;
      if (next) setActiveSection(next);
    };
    window.addEventListener("site-active-section", onActiveSection);
    return () => window.removeEventListener("site-active-section", onActiveSection);
  }, []);

  return (
    <>
      <aside className="left-menu global-fixed">
        <div>
          <p className="menu-heading">{content.navHeading}</p>
          <nav>
            {content.sections.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={`menu-item ${
                  pathname === "/"
                    ? item.id === activeSection
                      ? "active"
                      : ""
                    : item.id === routeSection
                      ? "active"
                      : ""
                }`}
              >
                <span>{item.navLabel}</span>
              </Link>
            ))}
          </nav>
          <div className="menu-status">
            <p>Flain Potter</p>
            <span>郭飛揚</span>
          </div>
        </div>
      </aside>

      <header className="top-menu global-fixed">
        <div className="language-wrap">
          <label htmlFor="global-language-select">{content.languageLabel}</label>
          <select
            id="global-language-select"
            className="language-select"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
          >
            {localeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown size={14} />
        </div>

        <button
          className={`theme-switch ${theme === "light" ? "light" : "dark"}`}
          onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          aria-label={content.themeLabel}
        >
          <span className="switch-track">
            <span className="switch-stars" />
            <span className="switch-sun" />
            <span className="switch-thumb" />
          </span>
        </button>

        <Link href="/admin" className="top-btn">
          {content.adminLabel}
        </Link>
      </header>
    </>
  );
}
