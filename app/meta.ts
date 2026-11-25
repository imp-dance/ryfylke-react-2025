import { content, type Lang } from "~/content";

const SITE_URL = "https://ryfylke.dev";

export function buildMeta(lang: Lang) {
  const t = content[lang];
  const alt = content[t.altLang];
  const url = `${SITE_URL}${t.path === "/" ? "" : t.path}`;
  const altUrl = `${SITE_URL}${
    alt.path === "/" ? "" : alt.path
  }`;

  return [
    { title: t.meta.title },
    { name: "description", content: t.meta.description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Ryfylke React" },
    { property: "og:title", content: t.meta.title },
    { property: "og:description", content: t.meta.description },
    { property: "og:url", content: url },
    {
      property: "og:image",
      content: `${SITE_URL}/static/og-image.png`,
    },
    {
      property: "og:locale",
      content: lang === "no" ? "nb_NO" : "en_US",
    },
    {
      property: "og:locale:alternate",
      content: lang === "no" ? "en_US" : "nb_NO",
    },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: t.meta.title },
    {
      name: "twitter:description",
      content: t.meta.description,
    },
    {
      name: "twitter:image",
      content: `${SITE_URL}/static/og-image.png`,
    },
    { tagName: "link", rel: "canonical", href: url },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: t.htmlLang,
      href: url,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: alt.htmlLang,
      href: altUrl,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: SITE_URL,
    },
  ];
}
