"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { defaultSiteData, GalleryItem, PortfolioItem } from "@/lib/site-data";
import { Locale, SectionId, localeOptions } from "@/lib/site-content";
import { resolveLocalePack, SiteOverrides } from "@/lib/site-overrides";

type Tab = "portfolio" | "gallery" | "texts";

const createId = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function adminCall(pin: string, action: string, payload: Record<string, unknown> = {}) {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin, action, payload }),
  });
  return res.json();
}

async function uploadImage(pin: string, base64: string, filename: string): Promise<string | null> {
  const result = await adminCall(pin, "upload-image", { base64, filename });
  return result.url ?? null;
}

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [storedPin, setStoredPin] = useState("");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<Tab>("portfolio");
  const [locale, setLocale] = useState<Locale>("zh");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(defaultSiteData.portfolio);
  const [gallery, setGallery] = useState<GalleryItem[]>(defaultSiteData.gallery);
  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const [textState, setTextState] = useState(() => resolveLocalePack("zh", {}));
  const [profileImage, setProfileImage] = useState("/profile-photo.svg");

  const list = useMemo(
    () => (tab === "portfolio" ? portfolio : gallery),
    [gallery, portfolio, tab],
  );

  const sectionTextChange = (
    sectionId: SectionId,
    field: "navLabel" | "title" | "subtitle" | "detail",
    value: string,
  ) => {
    setTextState((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, [field]: value } : section,
      ),
    }));
  };

  const resetForm = () => {
    setTitle("");
    setSubtitle("");
    setImage("");
    setDescription("");
    setEditingId(null);
  };

  const handleAuth = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const result = await adminCall(pin, "fetch-all");
    setLoading(false);

    if (result.error) {
      setStatus("PIN 错误。");
      return;
    }

    setAuthed(true);
    setStoredPin(pin);
    setStatus("");

    const p: PortfolioItem[] = (result.portfolio ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      title: row.title as string,
      subtitle: (row.subtitle as string) ?? "",
      image: (row.image as string) ?? "/placeholder-image.svg",
      description: (row.description as string) ?? "",
      asset_url: (row.asset_url as string) ?? undefined,
      asset_name: (row.asset_name as string) ?? undefined,
    }));

    const g: GalleryItem[] = (result.gallery ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      title: row.title as string,
      image: (row.image as string) ?? "/placeholder-image.svg",
      description: (row.description as string) ?? "",
      asset_url: (row.asset_url as string) ?? undefined,
      asset_name: (row.asset_name as string) ?? undefined,
    }));

    if (p.length > 0) setPortfolio(p);
    if (g.length > 0) setGallery(g);

    const ov: SiteOverrides = {};
    for (const row of (result.overrides ?? []) as { locale: string; data: Record<string, unknown> }[]) {
      ov[row.locale as Locale] = row.data as SiteOverrides[Locale];
    }
    setOverrides(ov);
    setTextState(resolveLocalePack(locale, ov));

    const settingsArr = (result.settings ?? []) as { key: string; value: string }[];
    const profileRow = settingsArr.find((s) => s.key === "profile_image");
    if (profileRow) setProfileImage(profileRow.value);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setStatus("请填写标题。");
      return;
    }

    setLoading(true);

    if (tab === "portfolio") {
      const item = {
        id: editingId ?? createId(title),
        title: title.trim(),
        subtitle: subtitle.trim() || "Placeholder subtitle",
        image: image.trim() || "/placeholder-image.svg",
        description: description.trim() || "Placeholder description",
        sort_order: editingId ? undefined : portfolio.length,
      };
      const result = await adminCall(storedPin, "upsert-portfolio", { item });
      if (result.error) {
        setStatus(`错误: ${result.error}`);
      } else {
        const rest = portfolio.filter((e) => e.id !== item.id);
        setPortfolio([{ ...item, asset_url: undefined, asset_name: undefined }, ...rest]);
        setStatus("保存成功。");
      }
    } else if (tab === "gallery") {
      const item = {
        id: editingId ?? createId(title),
        title: title.trim(),
        image: image.trim() || "/placeholder-image.svg",
        description: description.trim() || "Placeholder description",
        sort_order: editingId ? undefined : gallery.length,
      };
      const result = await adminCall(storedPin, "upsert-gallery", { item });
      if (result.error) {
        setStatus(`错误: ${result.error}`);
      } else {
        const rest = gallery.filter((e) => e.id !== item.id);
        setGallery([{ ...item, asset_url: undefined, asset_name: undefined }, ...rest]);
        setStatus("保存成功。");
      }
    }

    setLoading(false);
    resetForm();
  };

  const handleEdit = (id: string) => {
    if (tab === "portfolio") {
      const item = portfolio.find((e) => e.id === id);
      if (!item) return;
      setEditingId(item.id);
      setTitle(item.title);
      setImage(item.image);
      setDescription(item.description);
      setSubtitle(item.subtitle);
    } else {
      const item = gallery.find((e) => e.id === id);
      if (!item) return;
      setEditingId(item.id);
      setTitle(item.title);
      setImage(item.image);
      setDescription(item.description);
      setSubtitle("");
    }
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    const action = tab === "portfolio" ? "delete-portfolio" : "delete-gallery";
    await adminCall(storedPin, action, { id });
    if (tab === "portfolio") {
      setPortfolio((prev) => prev.filter((e) => e.id !== id));
    } else {
      setGallery((prev) => prev.filter((e) => e.id !== id));
    }
    if (editingId === id) resetForm();
    setStatus("已删除。");
    setLoading(false);
  };

  const onImageUpload = async (file: File | null) => {
    if (!file) return;
    setLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        const url = await uploadImage(storedPin, reader.result, file.name);
        if (url) {
          setImage(url);
          setStatus("图片已上传。");
        } else {
          setStatus("图片上传失败。");
        }
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const saveTextOverrides = async () => {
    setLoading(true);
    const localeData = {
      name: textState.name,
      role: textState.role,
      scrollHint: textState.scrollHint,
      navHeading: textState.navHeading,
      languageLabel: textState.languageLabel,
      themeLabel: textState.themeLabel,
      adminLabel: textState.adminLabel,
      sections: textState.sections.reduce((acc, section) => {
        acc[section.id] = {
          navLabel: section.navLabel,
          title: section.title,
          subtitle: section.subtitle,
          detail: section.detail,
        };
        return acc;
      }, {} as Record<SectionId, Partial<(typeof textState.sections)[number]>>),
    };
    await adminCall(storedPin, "save-text-overrides", { locale, data: localeData });
    setOverrides((prev) => ({ ...prev, [locale]: localeData }));
    setStatus("文本已保存。");
    setLoading(false);
  };

  const onProfileImageUpload = async (file: File | null) => {
    if (!file) return;
    setLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        const url = await uploadImage(storedPin, reader.result, file.name);
        if (url) {
          await adminCall(storedPin, "save-setting", { key: "profile_image", value: url });
          setProfileImage(url);
          setStatus("头像已更新。");
        } else {
          setStatus("头像上传失败。");
        }
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!authed) {
    return (
      <main className="admin-shell">
        <form className="admin-login" onSubmit={handleAuth}>
          <h1>Admin Access</h1>
          <p>Enter PIN to manage all website content.</p>
          <input
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            placeholder="Admin PIN"
          />
          <button type="submit" disabled={loading}>
            {loading ? "验证中..." : "Enter"}
          </button>
          {status && <p className="upload-hint">{status}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-head">
        <h1>Site Manager</h1>
        <div className="admin-actions">
          <button className={tab === "portfolio" ? "active" : ""} onClick={() => setTab("portfolio")}>
            Portfolio
          </button>
          <button className={tab === "gallery" ? "active" : ""} onClick={() => setTab("gallery")}>
            Gallery
          </button>
          <button className={tab === "texts" ? "active" : ""} onClick={() => setTab("texts")}>
            Text & Menu
          </button>
          <Link href="/" className="top-btn">
            回到主页
          </Link>
        </div>
      </header>

      {loading && <p className="upload-hint">处理中...</p>}

      {tab === "texts" && (
        <section className="admin-form full">
          <h2>Text & Menu Editor</h2>
          <div className="language-wrap">
            <label htmlFor="admin-locale">语言</label>
            <select
              id="admin-locale"
              className="language-select"
              value={locale}
              onChange={(event) => {
                const nextLocale = event.target.value as Locale;
                setLocale(nextLocale);
                setTextState(resolveLocalePack(nextLocale, overrides));
              }}
            >
              {localeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <input
            value={textState.name}
            onChange={(event) => setTextState((prev) => ({ ...prev, name: event.target.value }))}
            placeholder="Site name"
          />
          <input
            value={textState.role}
            onChange={(event) => setTextState((prev) => ({ ...prev, role: event.target.value }))}
            placeholder="Role text"
          />
          <input
            value={textState.scrollHint}
            onChange={(event) => setTextState((prev) => ({ ...prev, scrollHint: event.target.value }))}
            placeholder="Scroll hint"
          />
          <input
            value={textState.navHeading}
            onChange={(event) => setTextState((prev) => ({ ...prev, navHeading: event.target.value }))}
            placeholder="Menu heading"
          />
          <label className="upload-label">
            Profile image
            <input
              type="file"
              accept="image/*"
              onChange={(event) => onProfileImageUpload(event.target.files?.[0] ?? null)}
            />
          </label>
          {profileImage !== "/profile-photo.svg" && (
            <img src={profileImage} alt="Profile preview" style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }} />
          )}
          {textState.sections.map((section) => (
            <article key={section.id} className="admin-section-card">
              <h3>{section.id}</h3>
              <input
                value={section.navLabel}
                onChange={(event) => sectionTextChange(section.id, "navLabel", event.target.value)}
                placeholder="Menu label"
              />
              <input
                value={section.title}
                onChange={(event) => sectionTextChange(section.id, "title", event.target.value)}
                placeholder="Section title"
              />
              <input
                value={section.subtitle}
                onChange={(event) => sectionTextChange(section.id, "subtitle", event.target.value)}
                placeholder="Section subtitle"
              />
              <textarea
                value={section.detail}
                onChange={(event) => sectionTextChange(section.id, "detail", event.target.value)}
                placeholder="Section detail text"
              />
            </article>
          ))}
          <button onClick={saveTextOverrides} disabled={loading}>
            Save Text Settings
          </button>
          {status && <p className="upload-hint">{status}</p>}
        </section>
      )}

      {tab !== "texts" && (
        <section className="admin-grid">
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Edit item" : "Add item"}</h2>
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" />
            {tab === "portfolio" && (
              <input
                value={subtitle}
                onChange={(event) => setSubtitle(event.target.value)}
                placeholder="Subtitle"
              />
            )}
            <input value={image} onChange={(event) => setImage(event.target.value)} placeholder="Image URL" />
            <label className="upload-label">
              Upload image
              <input
                type="file"
                accept="image/*"
                onChange={(event) => onImageUpload(event.target.files?.[0] ?? null)}
              />
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Description"
            />
            <button type="submit" disabled={loading}>
              {editingId ? "Save changes" : "Add item"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel edit
              </button>
            )}
            {status && <p className="upload-hint">{status}</p>}
          </form>

          <div className="admin-list">
            {list.map((entry) => (
              <article key={entry.id}>
                <div>
                  <h3>{entry.title}</h3>
                  <p>{entry.id}</p>
                </div>
                <div>
                  <button onClick={() => handleEdit(entry.id)}>Edit</button>
                  <button onClick={() => handleDelete(entry.id)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
