import type { Metadata } from "next";

type SeoMetadataOptions = {
  title: string;
  description: string;
  canonical?: string;
  robots?: Metadata["robots"];
};

export function createSeoMetadata({
  title,
  description,
  canonical,
  robots,
}: SeoMetadataOptions): Metadata {
  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title,
      description,
      siteName: "Foodies",
      locale: "en_US",
      type: "website",
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    ...(robots ? { robots } : {}),
  };
}
