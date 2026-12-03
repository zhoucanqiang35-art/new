import type { CSSProperties } from "react";
import type { Locale } from "../data/locales";
import { officialHelpLabel, officialHelpUrl, shoppingCopy } from "../data/shopping-guide-copy";
import { shoppingSteps } from "../data/shopping-guide";
import { storefrontLabels } from "../data/storefront";

export default function ShoppingGuide({ locale }: { locale: Locale }) {
  const copy = (text: string) => shoppingCopy(locale, text);
  const shop = storefrontLabels(locale);

  return <section className="section-shell illustrated-guide">
    <a className="official-guide-link" href={officialHelpUrl} target="_blank" rel="noopener">{copy(officialHelpLabel)}</a>
    <ol className="illustrated-steps">
      {shoppingSteps(locale).map((step, index) => {
        const pictureSearch = step.title === "image-search";
        const title = pictureSearch ? shop.image : copy(step.title);
        const description = pictureSearch ? shop.drop : copy(step.summary ?? "");
        const alt = pictureSearch ? shop.image : copy(step.alt ?? step.title);
        const source = `/storefront/guide/${step.screenshot}`;
        const external = !step.href.startsWith("/");
        return <li key={step.screenshot} className="illustrated-step">
          <div className="step-heading"><span aria-hidden="true">{index + 1}</span><h2>{title}</h2></div>
          <p>{description}</p>
          <figure>
            <a href={source} target="_blank" rel="noopener">
              <img src={source} alt={alt} width={step.width} height={step.height} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
              {step.mark && <span className="guide-photo-arrow" aria-hidden="true" style={{ "--mark-x": `${step.mark[0]}%`, "--mark-y": `${step.mark[1]}%` } as CSSProperties}>↓</span>}
            </a>
            <figcaption>{alt}</figcaption>
          </figure>
          <a className="step-action" href={step.href} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>{pictureSearch ? shop.image : copy(step.action)}</a>
        </li>;
      })}
    </ol>
  </section>;
}
