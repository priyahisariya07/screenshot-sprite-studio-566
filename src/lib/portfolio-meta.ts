export function portfolioMeta(title: string, description: string) {
  return { meta: [
    { title: `${title} | Priya Hisariya` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Priya Hisariya` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}