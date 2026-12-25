import type { Metadata } from "next";

export const COMPANY_NAME = "Zowkins Enterprise Ltd";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = title === COMPANY_NAME ? title : `${title} | ${COMPANY_NAME}`;
  return {
    title: title === COMPANY_NAME ? { absolute: title } : title,
    description,
    openGraph: { title: socialTitle, description, url: path, siteName: COMPANY_NAME, type: "website" },
    twitter: { card: "summary_large_image", title: socialTitle, description },
  };
}
