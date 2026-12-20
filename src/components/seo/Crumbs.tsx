import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import styles from "./SeoPage.module.css";

export type Crumb = { name: string; href?: string };

/** Server-rendered breadcrumb trail. The last item is the current page. */
export default function Crumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav className={styles.crumbs} aria-label={label}>
      {items.map((c, i) => (
        <span key={`${c.name}-${i}`} style={{ display: "contents" }}>
          {i > 0 && <span aria-hidden="true">›</span>}
          {c.href ? (
            <Link href={c.href}>{c.name}</Link>
          ) : (
            <span aria-current="page">{c.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** BreadcrumbList JSON-LD for the same trail (absolute URLs). */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteConfig.url}${c.path}`,
    })),
  };
}
