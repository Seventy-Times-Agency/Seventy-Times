import Link from "next/link";
import { Fragment } from "react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/config";
import type { Block } from "@/data/blog/types";
import styles from "./SeoPage.module.css";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** "/services/ads" -> "/ru/services/ads", "/#lead" -> "/ru#lead". */
function localHref(locale: Locale, href: string): string {
  const [path, hash] = href.split("#");
  return `${localizedPath(locale, path)}${hash ? `#${hash}` : ""}`;
}

/** Renders [text](/path) links and **bold** inside a string. */
export function Inline({ text, locale }: { text: string; locale: Locale }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) {
      out.push(<strong key={m.index}>{m[3]}</strong>);
    } else {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={localHref(locale, href)}>
            {m[1]}
          </Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">
            {m[1]}
          </a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export default function RichText({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <div className={styles.article}>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {"h2" in b && <h2>{b.h2}</h2>}
          {"p" in b && (
            <p>
              <Inline text={b.p} locale={locale} />
            </p>
          )}
          {"ul" in b && (
            <ul>
              {b.ul.map((li, j) => (
                <li key={j}>
                  <Inline text={li} locale={locale} />
                </li>
              ))}
            </ul>
          )}
          {"ol" in b && (
            <ol>
              {b.ol.map((li, j) => (
                <li key={j}>
                  <Inline text={li} locale={locale} />
                </li>
              ))}
            </ol>
          )}
          {"tip" in b && (
            <p className={styles.tip}>
              <Inline text={b.tip} locale={locale} />
            </p>
          )}
        </Fragment>
      ))}
    </div>
  );
}

/** Plain text of a string with markdown links/bold stripped (for JSON-LD). */
export function plain(text: string): string {
  return text.replace(LINK, (_m, a, _h, b) => a ?? b ?? "");
}
