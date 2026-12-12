import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://nachtigal.mooo.com";

export const SITE_NAME = "NACHTIGAL X.T | Financial Group";
export const INSTAGRAM_URL = "https://instagram.com/nachtigal.fg";
export const INSTAGRAM_HANDLE = "@nachtigal.fg";

export function pageOpenGraph(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
): NonNullable<Metadata["openGraph"]> {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return {
    type,
    url: `${SITE_URL}${clean}`,
    siteName: "NACHTIGAL X.T Financial Group",
    locale: "uz_UZ",
    title,
    description,
  };
}
