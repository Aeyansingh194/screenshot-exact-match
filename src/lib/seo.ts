import { BRAND } from "./brand";

export function pageMeta(title: string, description: string) {
  const full = `${title} — ${BRAND.descriptor}`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
