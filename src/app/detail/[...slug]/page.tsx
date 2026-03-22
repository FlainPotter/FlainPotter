"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { defaultSiteData, PortfolioItem, GalleryItem } from "@/lib/site-data";
import { detailAccent, Locale, localeContent, localeOptions, SectionId } from "@/lib/site-content";
import { resolveLocalePack, SiteOverrides, LocaleOverride } from "@/lib/site-overrides";

const isSectionId = (value: string): value is SectionId => {
  return ["home", "profile", "portfolio", "gallery", "guestbook", "hidden"].includes(value);
};

export default function DetailPage() {
  const params = useParams<{ slug: string[] }>();
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "zh";
    const saved = window.localStorage.getItem("site-locale") as Locale | null;
    return saved && localeContent[saved] ? saved : "zh";
  });
  const [direction] = useState<"right" | null>(() => {
    if (typeof window === "undefined") return null;
    const value = new URLSearchParams(window.location.search).get("direction");
    return value === "right" ? "right" : null;
  });
  const [siteData, setSiteData] = useState(() => defaultSiteData);
  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const slug = params.slug ?? [];
  const main = slug[0];
  const child = slug[1];
  const content = useMemo(() => resolveLocalePack(locale, overrides), [locale, overrides]);

  const section = useMemo(() => {
    if (!main || !isSectionId(main)) return null;
    return content.sections.find((item) => item.id === main) ?? null;
  }, [content.sections, main]);

  const isCollection = main === "portfolio" || main === "gallery";
  const portfolioItem = main === "portfolio" && child
    ? siteData.portfolio.find((entry) => entry.id === child) ?? null
    : null;
  const galleryItem = main === "gallery" && child
    ? siteData.gallery.find((entry) => entry.id === child) ?? null
    : null;

  useEffect(() => {
    fetch("/api/site-data")
      .then((res) => res.json())
      .then((data) => {
        const p: PortfolioItem[] = (data.portfolio ?? []).map((r: Record<string, unknown>) => ({
          id: r.id as string, title: r.title as string,
          subtitle: (r.subtitle as string) ?? "", image: (r.image as string) ?? "/placeholder-image.svg",
          description: (r.description as string) ?? "",
        }));
        const g: GalleryItem[] = (data.gallery ?? []).map((r: Record<string, unknown>) => ({
          id: r.id as string, title: r.title as string,
          image: (r.image as string) ?? "/placeholder-image.svg",
          description: (r.description as string) ?? "",
        }));
        if (p.length > 0 || g.length > 0) {
          setSiteData({
            portfolio: p.length > 0 ? p : defaultSiteData.portfolio,
            gallery: g.length > 0 ? g : defaultSiteData.gallery,
          });
        }
        const ov: SiteOverrides = {};
        for (const row of (data.overrides ?? []) as { locale: string; data: LocaleOverride }[]) {
          ov[row.locale as Locale] = row.data;
        }
        setOverrides(ov);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onLocaleChanged = (event: Event) => {
      const custom = event as CustomEvent<Locale>;
      if (custom.detail && localeContent[custom.detail]) {
        setLocale(custom.detail);
      }
    };
    window.addEventListener("site-locale-changed", onLocaleChanged);
    if (main && isSectionId(main)) {
      window.dispatchEvent(new CustomEvent("site-active-section", { detail: main }));
    }
    return () => window.removeEventListener("site-locale-changed", onLocaleChanged);
  }, [main]);

  if (!section) {
    return (
      <main className="detail-shell">
        <h1>Not Found</h1>
        <Link href="/?direction=left" className="detail-back">
          <ArrowLeft size={16} />
          {content.backHome}
        </Link>
      </main>
    );
  }

  return (
    <motion.main
      className="detail-shell"
      initial={{ opacity: 0, x: direction === "right" ? 90 : 0 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <header className="detail-top">
        <Link href="/?direction=left" className="detail-back">
          <ArrowLeft size={16} />
          {content.backHome}
        </Link>
        <select
          className="language-select detail-lang"
          value={locale}
          onChange={(event) => setLocale(event.target.value as Locale)}
        >
          {localeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </header>

      {!isCollection && (
        <article className={`detail-card accent-${detailAccent[section.id]}`}>
          <p className="detail-tag">{section.navLabel}</p>
          <h1>{section.title}</h1>
          <h2>{section.subtitle}</h2>
          <p>{section.detail}</p>
        </article>
      )}

      {isCollection && !child && (
        <section className="collection-detail">
          <h1>{section.title}</h1>
          <p>{section.subtitle}</p>
          <div className="collection-grid">
            {main === "portfolio" &&
              siteData.portfolio.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/detail/${main}/${entry.id}?direction=right`}
                  className="collection-item"
                >
                  <img src={entry.image} alt={entry.title} loading="lazy" />
                  <h3>{entry.title}</h3>
                  <span>{entry.subtitle}</span>
                </Link>
              ))}
            {main === "gallery" &&
              siteData.gallery.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/detail/${main}/${entry.id}?direction=right`}
                  className="collection-item"
                >
                  <img src={entry.image} alt={entry.title} loading="lazy" />
                  <h3>{entry.title}</h3>
                  <span>{entry.description}</span>
                </Link>
              ))}
          </div>
        </section>
      )}

      {main === "portfolio" && child && portfolioItem && (
        <article className="detail-card accent-cyan">
          <p className="detail-tag">{section.navLabel}</p>
          <h1>{portfolioItem.title}</h1>
          <h2>{portfolioItem.subtitle}</h2>
          <div className="detail-media">
            <img src={portfolioItem.image} alt={portfolioItem.title} loading="lazy" />
          </div>
          <p>{portfolioItem.description}</p>
          {portfolioItem.asset_url && (
            <a href={portfolioItem.asset_url} download={portfolioItem.asset_name ?? "asset-file"} className="detail-link">
              Download {portfolioItem.asset_name ?? "file"}
            </a>
          )}
          <Link href={`/detail/${main}?direction=left`} className="detail-link">
            {content.viewAllButton}
          </Link>
        </article>
      )}

      {main === "gallery" && child && galleryItem && (
        <article className="detail-card accent-violet">
          <p className="detail-tag">{section.navLabel}</p>
          <h1>{galleryItem.title}</h1>
          <h2>{section.subtitle}</h2>
          <div className="detail-media">
            <img src={galleryItem.image} alt={galleryItem.title} loading="lazy" />
          </div>
          <p>{galleryItem.description}</p>
          {galleryItem.asset_url && (
            <a href={galleryItem.asset_url} download={galleryItem.asset_name ?? "asset-file"} className="detail-link">
              Download {galleryItem.asset_name ?? "file"}
            </a>
          )}
          <Link href={`/detail/${main}?direction=left`} className="detail-link">
            {content.viewAllButton}
          </Link>
        </article>
      )}

      {isCollection && child && !portfolioItem && !galleryItem && (
        <article className="detail-card">
          <h1>Not Found</h1>
          <p>The selected item does not exist. Please return to list page.</p>
          <Link href={`/detail/${main}?direction=left`} className="detail-link">
            {content.viewAllButton}
          </Link>
        </article>
      )}
    </motion.main>
  );
}
