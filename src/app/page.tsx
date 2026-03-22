"use client";

import { FormEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MouseTrail } from "@/components/mouse-trail";
import { SafeImage } from "@/components/safe-image";
import { WheelMarquee } from "@/components/wheel-marquee";
import { defaultSiteData, PortfolioItem, GalleryItem, SiteData } from "@/lib/site-data";
import { normalizeImageUrl } from "@/lib/normalize-image-url";
import { Locale, localeContent } from "@/lib/site-content";
import { DEFAULT_PROFILE_IMAGE } from "@/lib/default-profile-image";
import { resolveLocalePack, SiteOverrides, LocaleOverride } from "@/lib/site-overrides";

type GuestbookMessage = {
  id?: string;
  name: string;
  content: string;
};

export default function Home() {
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollRootRef = useRef<HTMLDivElement>(null);
  const [direction] = useState<"left" | null>(() => {
    if (typeof window === "undefined") return null;
    const value = new URLSearchParams(window.location.search).get("direction");
    return value === "left" ? "left" : null;
  });
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "zh";
    const saved = window.localStorage.getItem("site-locale") as Locale | null;
    return saved && localeContent[saved] ? saved : "zh";
  });
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [siteData, setSiteData] = useState<SiteData>(defaultSiteData);
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [hiddenRequested, setHiddenRequested] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("hidden-requested") === "true";
  });
  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const [profileImage, setProfileImage] = useState(DEFAULT_PROFILE_IMAGE);
  const content = useMemo(() => resolveLocalePack(locale, overrides), [locale, overrides]);
  const portfolioLoop = [...siteData.portfolio, ...siteData.portfolio];
  const galleryLoop = [...siteData.gallery, ...siteData.gallery];

  useEffect(() => {
    document.documentElement.classList.add("home-snap");
    return () => document.documentElement.classList.remove("home-snap");
  }, []);

  useEffect(() => {
    window.localStorage.setItem("site-locale", locale);
  }, [locale]);

  useEffect(() => {
    fetch("/api/site-data")
      .then((res) => res.json())
      .then((data) => {
        const p: PortfolioItem[] = (data.portfolio ?? []).map((r: Record<string, unknown>) => ({
          id: r.id as string, title: r.title as string,
          subtitle: (r.subtitle as string) ?? "", image: normalizeImageUrl(r.image as string | undefined),
          description: (r.description as string) ?? "",
        }));
        const g: GalleryItem[] = (data.gallery ?? []).map((r: Record<string, unknown>) => ({
          id: r.id as string, title: r.title as string,
          image: normalizeImageUrl(r.image as string | undefined),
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
        const profileUrl = normalizeImageUrl(data.profileImage as string | undefined);
        if (profileUrl && profileUrl !== DEFAULT_PROFILE_IMAGE) {
          setProfileImage(profileUrl);
        }
      })
      .catch(() => {});
    fetch("/api/guestbook")
      .then((res) => res.json())
      .then((data: GuestbookMessage[]) => setMessages(data))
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
    return () => window.removeEventListener("site-locale-changed", onLocaleChanged);
  }, []);

  useLayoutEffect(() => {
    const root = scrollRootRef.current;
    if (!root) return;
    const ids = content.sections.map((section) => section.id);
    const observer = new IntersectionObserver(
      (entries) => {
        let best: { id: string; ratio: number } | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!best || entry.intersectionRatio > best.ratio) {
            best = { id: entry.target.id, ratio: entry.intersectionRatio };
          }
        }
        if (best) {
          window.dispatchEvent(new CustomEvent("site-active-section", { detail: best.id }));
        }
      },
      { threshold: [0.2, 0.45, 0.65], root, rootMargin: "-10% 0px -38% 0px" },
    );

    ids.forEach((id) => {
      const node = sectionRefs.current[id];
      if (node) observer.observe(node);
    });
    window.dispatchEvent(new CustomEvent("site-active-section", { detail: "home" }));
    return () => observer.disconnect();
  }, [content.sections]);

  const handleMessageSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), content: message.trim() }),
      });
      const newMsg = await res.json();
      setMessages((prev) => [newMsg, ...prev].slice(0, 20));
      setName("");
      setMessage("");
    } catch {
      // fall back silently
    }
  };

  const handleHiddenRequest = () => {
    setHiddenRequested(true);
    window.localStorage.setItem("hidden-requested", "true");
  };

  return (
    <div ref={scrollRootRef} className="home-snap-scroll">
      <motion.main
        className="site-shell site-shell--snap"
        initial={{ opacity: 0, x: direction === "left" ? -80 : 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: [0.2, 0.65, 0.2, 1] }}
      >
        <MouseTrail />

        <motion.section
          id="home"
          className="panel hero"
          ref={(node) => {
            sectionRefs.current.home = node;
          }}
          initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-photo">
            <SafeImage src={profileImage} alt="Profile" className="object-cover w-full h-full" />
          </div>
          <h1>Flain Potter</h1>
          <p className="hero-cn-name">郭飛揚</p>
          <span className="scroll-hint">{content.scrollHint}</span>
        </motion.section>

        {content.sections
          .filter((section) => section.id !== "home")
          .map((section) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="panel"
              ref={(node) => {
                sectionRefs.current[section.id] = node;
              }}
              initial={{ opacity: 0, y: 80, scale: 0.96, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ amount: 0.32, once: false }}
              transition={{ duration: 0.8, ease: [0.2, 0.65, 0.2, 1] }}
            >
              <div className="panel-header">
                <h2>{section.title}</h2>
                <p>{section.subtitle}</p>
              </div>

              {section.id === "profile" && (
                <div className="profile-block">
                  <div className="profile-photo">
                    <SafeImage src={profileImage} alt="Profile" className="object-cover w-full h-full" />
                  </div>
                  <div className="profile-bio">
                    <p>{section.detail}</p>
                  </div>
                </div>
              )}

              {section.id === "portfolio" && (
                <div className="infinite-wrap">
                  <WheelMarquee>
                    {portfolioLoop.map((project, idx) => (
                      <Link
                        key={`${project.id}-${idx}`}
                        href={`/detail/portfolio/${project.id}?direction=right`}
                        className="infinite-card"
                      >
                        <SafeImage src={project.image} alt={project.title} loading="lazy" />
                        <h3>{project.title}</h3>
                        <p>{project.subtitle}</p>
                      </Link>
                    ))}
                  </WheelMarquee>
                </div>
              )}

              {section.id === "gallery" && (
                <div className="infinite-wrap">
                  <WheelMarquee reverse>
                    {galleryLoop.map((item, idx) => (
                      <Link
                        key={`${item.id}-${idx}`}
                        href={`/detail/gallery/${item.id}?direction=right`}
                        className="infinite-card gallery"
                      >
                        <SafeImage src={item.image} alt={item.title} loading="lazy" />
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </Link>
                    ))}
                  </WheelMarquee>
                </div>
              )}

              {section.id === "guestbook" && (
                <div className="guestbook-block">
                  <form onSubmit={handleMessageSubmit} className="guestbook-form">
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={content.guestbook.placeholderName}
                      maxLength={26}
                    />
                    <textarea
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder={content.guestbook.placeholderMessage}
                      maxLength={180}
                    />
                    <button type="submit">{content.guestbook.submit}</button>
                  </form>

                  <div className="message-list">
                    {messages.length === 0 && <p>{content.guestbook.noMessage}</p>}
                    {messages.map((entry, index) => (
                      <article key={entry.id ?? `${entry.name}-${index}`}>
                        <h4>{entry.name}</h4>
                        <span>{entry.content}</span>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {section.id === "hidden" && (
                <div className="hidden-gate">
                  <h3>{content.hidden.lockTitle}</h3>
                  <p>{content.hidden.lockText}</p>
                  <button onClick={handleHiddenRequest} disabled={hiddenRequested}>
                    {hiddenRequested ? content.hidden.pending : content.hidden.requestButton}
                  </button>
                </div>
              )}

              {(section.id === "portfolio" || section.id === "gallery") && (
                <Link
                  href={`/detail/${section.id}?direction=right`}
                  className="detail-link"
                >
                  {content.viewAllButton}
                </Link>
              )}
            </motion.section>
          ))}
      </motion.main>
    </div>
  );
}
