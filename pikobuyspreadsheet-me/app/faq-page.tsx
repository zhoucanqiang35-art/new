import type { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';
import { labels, localeList, prefix, type Language } from './catalog-language';
import { faqGroups, faqSources } from './faq-content';
import { SiteFooter, SiteHeader } from './site-chrome';

function faqTitle(lang: Language) {
  return lang === 'zh' ? 'PikoBuy 常见问题' : 'PikoBuy ' + labels(lang).faq;
}

export function faqMetadata(lang: Language): Metadata {
  const route = (code: Language) => prefix(code) + '/faq';
  return {
    title: faqTitle(lang),
    description: lang === 'en'
      ? 'Practical answers about PikoBuy orders, warehouse QC, shipping, tracking and returns, with links to official policies.'
      : faqGroups(lang)[0].questions[0][1],
    alternates: {canonical: route(lang), languages: Object.fromEntries(localeList.map(code => [code, route(code)]))},
  };
}

export default function FaqPage({lang = 'en', embedded = false}: {lang?: Language; embedded?: boolean}) {
  const groups = faqGroups(lang);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: groups.flatMap(({questions}) => questions.map(([name,text]) => ({
      '@type': 'Question', name, inLanguage:lang, acceptedAnswer: {'@type':'Answer', text},
    }))),
  };
  const Wrapper = embedded ? "div" : "main";
  const Heading = embedded ? "h3" : "h1";
  return <>
    {!embedded && <SiteHeader lang={lang}/>}
    <Wrapper className="faq-page-wrap" lang={lang} dir={lang === 'ar' ? 'rtl' : undefined}>
      {!embedded && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>}
      <Heading>{faqTitle(lang)}</Heading>
      {lang === 'en' && <p className="faq-lead">Find out what to check before you order, after an item reaches the warehouse, and before you ship or request a return.</p>}
      {lang === 'zh' && <p className="faq-lead">从找商品到下单、验货、发国际包裹和申请退货，按阶段查看你需要核对的信息。</p>}
      {groups.map(({title,questions}, groupIndex) => <section className="faq-section" key={title || lang}>
        {title && <h2>{title}</h2>}
        {questions.map(([question, answer, source], index) => <details key={question} open={groupIndex === 0 && index === 0}>
          <summary><span>{question}</span><ChevronDown size={19} aria-hidden="true"/></summary>
          <div className="faq-answer">
            <p>{answer}</p>
            <a href={faqSources[source]} target="_blank" rel="noopener noreferrer">PikoBuy ↗</a>
          </div>
        </details>)}
      </section>)}
    </Wrapper>
    {!embedded && <SiteFooter lang={lang}/>}
  </>;
}
