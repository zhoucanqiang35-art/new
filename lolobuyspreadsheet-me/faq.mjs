import { title, intro, groups, featured } from './faq-content.mjs';
import { escape, localePath } from './assets/catalog-shared.mjs';

const sectionTitle = 'Frequently asked questions';
const allAnswers = 'Read all 30 answers';
const topicTitle = 'Jump to a topic';
const actions = {
  category: ['Browse products', '/search'],
  'image-search': ['Open image search', '/image-search'],
  'first-order': ['Open the illustrated shopping guide', '/how-lolobuy-works'],
  'qc-what': ['Read the QC photo guide', '/qc-guide'],
  estimate: ['Open LoloBuy’s freight estimator', 'https://www.lolobuy.com/estimate'],
  support: ['Open LoloBuy', 'https://www.lolobuy.com/'],
};
const entries = new Map(groups.flatMap(group => group.entries.map(entry => [entry[0],entry])));

export function faqMeta(copy) {
  return { title: copy[title] ?? title, description: copy[intro] ?? intro };
}

export function faqMarkup(lang, copy, home = false) {
  const phrase = text => escape(copy[text] ?? text);
  function question([id, heading, answer]) {
    const action = actions[id];
    const url = action?.[1];
    return `<details class="faq-question" id="${home ? 'home-' : ''}faq-${id}">
      <summary>${phrase(heading)}</summary>
      <div><p>${phrase(answer)}</p>${action ? `<a href="${escape(url.startsWith('/') ? localePath(url, lang) : url)}"${url.startsWith('/') ? '' : ' target="_blank" rel="noopener"'}>${phrase(action[0])} ↗</a>` : ''}</div>
    </details>`;
  }
  if (home) return `<section class="home-faq" id="faq"><header><h2>${phrase(sectionTitle)}</h2><p>${phrase(intro)}</p></header>
    <div class="home-faq-questions">${featured.map(id => question(entries.get(id))).join('')}</div>
    <a class="button" href="${localePath('/faq', lang)}">${phrase(allAnswers)}</a></section>`;
  return `<main class="wrap shop faq-page"><h1>${phrase(title)}</h1><p class="lead">${phrase(intro)}</p>
    <div class="faq-topics" role="navigation" aria-label="${phrase(topicTitle)}">${groups.map(group => `<a href="#topic-${group.id}">${phrase(group.title)}</a>`).join('')}</div>
    ${groups.map(group => `<section class="faq-topic" id="topic-${group.id}"><h2>${phrase(group.title)}</h2>${group.entries.map(question).join('')}</section>`).join('')}
  </main>`;
}
