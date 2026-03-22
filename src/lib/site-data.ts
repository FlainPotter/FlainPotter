import { getSupabase, isSupabaseConfigured } from "./supabase";

export type PortfolioItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  asset_url?: string;
  asset_name?: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  image: string;
  description: string;
  asset_url?: string;
  asset_name?: string;
};

export type SiteData = {
  portfolio: PortfolioItem[];
  gallery: GalleryItem[];
};

export const defaultSiteData: SiteData = {
  portfolio: [
    {
      id: "portfolio-item-01",
      title: "Portfolio Placeholder 01",
      subtitle: "Placeholder subtitle",
      image: "/placeholder-image.svg",
      description: "Placeholder description",
    },
    {
      id: "portfolio-item-02",
      title: "Portfolio Placeholder 02",
      subtitle: "Placeholder subtitle",
      image: "/placeholder-image.svg",
      description: "Placeholder description",
    },
    {
      id: "portfolio-item-03",
      title: "Portfolio Placeholder 03",
      subtitle: "Placeholder subtitle",
      image: "/placeholder-image.svg",
      description: "Placeholder description",
    },
  ],
  gallery: [
    {
      id: "Sunlight",
      title: "Sunlight",
      image: "/sunlight.JPG",
      description: "Shot in Kowloon Park",
    },
    {
      id: "Huang Yueyang in Sunligt",
      title: "My GF",
      image: "/HYY_in_Sunlight.CR2",
      description: "Shot in Kowloon Park",
    },
    {
      id: "gallery-item-03",
      title: "Gallery Placeholder 03",
      image: "/placeholder-image.svg",
      description: "Placeholder description",
    },
    {
      id: "gallery-item-04",
      title: "Gallery Placeholder 04",
      image: "/placeholder-image.svg",
      description: "Placeholder description",
    },
  ],
};

export async function fetchSiteData(): Promise<SiteData> {
  if (!isSupabaseConfigured()) return defaultSiteData;

  const sb = getSupabase();
  const [portfolioRes, galleryRes] = await Promise.all([
    sb
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true }),
    sb
      .from("gallery_items")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  const portfolio: PortfolioItem[] = (portfolioRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle ?? "",
    image: row.image ?? "/placeholder-image.svg",
    description: row.description ?? "",
    asset_url: row.asset_url ?? undefined,
    asset_name: row.asset_name ?? undefined,
  }));

  const gallery: GalleryItem[] = (galleryRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    image: row.image ?? "/placeholder-image.svg",
    description: row.description ?? "",
    asset_url: row.asset_url ?? undefined,
    asset_name: row.asset_name ?? undefined,
  }));

  if (portfolio.length === 0 && gallery.length === 0) {
    return defaultSiteData;
  }

  return {
    portfolio: portfolio.length > 0 ? portfolio : defaultSiteData.portfolio,
    gallery: gallery.length > 0 ? gallery : defaultSiteData.gallery,
  };
}
