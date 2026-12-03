import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { faqGroups, faqIntro, faqTitle } from "../data/faq";
import { faqLocalization } from "../data/faq-localization";
import { catalogPath } from "../data/storefront";
import { tr } from "../data/translate";

export function faqCopy(locale: Locale, text: string) {
  return faqLocalization.getStore()?.[text] ?? tr(locale, text);
}

export function faqSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap(group => group.entries.map(([, title, answer]) => ({
      "@type": "Question",
      name: faqCopy(locale, title),
      acceptedAnswer: { "@type": "Answer", text: faqCopy(locale, answer) },
    }))),
  };
}

export default function FaqTopics({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const text = (value: string) => faqCopy(locale, value);
  const actions: Record<string, [string, string]> = {
    category: ["Browse products", catalogPath(locale)],
    "image-search": ["Open image search", catalogPath(locale, "/image-search")],
    "first-order": ["Open the illustrated shopping guide", localizedPath(locale, "guides")],
    "qc-what": ["Read the QC photo guide", localizedPath(locale, "guide/qc-photos")],
    estimate: ["Open LoloBuy’s freight estimator", "https://www.lolobuy.com/estimate"],
    support: ["Open LoloBuy", "https://www.lolobuy.com/"],
  };
  const prefix = home ? "home-faq" : "faq";
  const questions = (group: (typeof faqGroups)[number]) => <div className="topic-questions">
    {group.entries.map(([id, title, answer]) => {
      const action = actions[id];
      const external = action?.[1].startsWith("https://");
      return <details className="faq-answer" id={`${prefix}-${id}`} key={id}>
        <summary>{text(title)}</summary>
        <p>{text(answer)}</p>
        {action && <a href={action[1]} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>{text(action[0])}</a>}
      </details>;
    })}
  </div>;

  return <>
    {home ? <p className="home-section-lead">{text(faqIntro)}</p> :
      <nav className="faq-topic-nav" aria-label={text("Jump to a topic")}>
        {faqGroups.map(group => <a key={group.id} href={`#${prefix}-${group.id}`}>{text(group.title)}</a>)}
      </nav>}
    <div className={home ? "home-faq-topics" : "faq-topics-page"}>
      {faqGroups.map(group => home ?
        <details className="home-faq-topic" key={group.id}>
          <summary>{text(group.title)} <small>{group.entries.length}</small></summary>
          {questions(group)}
        </details> :
        <section className="faq-topic" id={`${prefix}-${group.id}`} key={group.id}>
          <h2>{text(group.title)}</h2>
          {questions(group)}
        </section>)}
    </div>
  </>;
}

export { faqTitle, faqIntro };
