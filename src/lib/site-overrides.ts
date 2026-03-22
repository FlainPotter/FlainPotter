import { Locale, LocalePack, SectionId, localeContent } from "@/lib/site-content";
import { DEFAULT_PROFILE_IMAGE } from "./default-profile-image";
import { getSupabase, isSupabaseConfigured } from "./supabase";

export type LocaleOverride = {
  name?: string;
  role?: string;
  scrollHint?: string;
  navHeading?: string;
  languageLabel?: string;
  themeLabel?: string;
  sections?: Partial<Record<SectionId, Partial<LocalePack["sections"][number]>>>;
};

export type SiteOverrides = Partial<Record<Locale, LocaleOverride>>;

export async function fetchSiteOverrides(): Promise<SiteOverrides> {
  if (!isSupabaseConfigured()) return {};
  const { data } = await getSupabase().from("text_overrides").select("*");
  if (!data || data.length === 0) {
    return {};
  }
  const result: SiteOverrides = {};
  for (const row of data) {
    result[row.locale as Locale] = row.data as LocaleOverride;
  }
  return result;
}

export async function fetchProfileImage(): Promise<string> {
  if (!isSupabaseConfigured()) return DEFAULT_PROFILE_IMAGE;
  const { data } = await getSupabase()
    .from("site_settings")
    .select("value")
    .eq("key", "profile_image")
    .single();
  return data?.value ?? DEFAULT_PROFILE_IMAGE;
}

export const resolveLocalePack = (locale: Locale, overrides: SiteOverrides): LocalePack => {
  const base = localeContent[locale];
  const localeOverride = overrides[locale];
  if (!localeOverride) {
    return base;
  }

  const mergedSections = base.sections.map((section) => {
    const partial = localeOverride.sections?.[section.id];
    if (!partial) {
      return section;
    }
    return {
      ...section,
      ...partial,
      id: section.id,
    };
  });

  return {
    ...base,
    ...localeOverride,
    sections: mergedSections,
    guestbook: base.guestbook,
    hidden: base.hidden,
  };
};
