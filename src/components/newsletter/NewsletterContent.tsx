import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { Car, Users, Goal, ArrowRight } from "lucide-react";
import type { NewsletterArticle, NewsletterIssue } from "@/content/newsletter/types";

export function NewsletterText({ children }: { children: string }) {
  return (
    <div className="newsletter-prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

// Kept mounted so the print stylesheet can reveal every story in reading order.
export function NewsletterPanel({ id, labelledBy, hidden, children }: {
  id: string;
  labelledBy: string;
  hidden: boolean;
  children: ReactNode;
}) {
  return <div id={id} role="tabpanel" aria-labelledby={labelledBy} tabIndex={0} hidden={hidden} className="newsletter-tab-panel">{children}</div>;
}

export function FeaturedStories({ articles, onSelect }: { articles: NewsletterArticle[]; onSelect: (id: string) => void }) {
  return (
    <nav aria-label="Featured stories" className="newsletter-features">
      {articles.map((article) => (
        <figure key={article.id} className="newsletter-feature">
          <a href={`#${article.id}`} className="newsletter-feature-link" onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelect(article.id);
          }}>
            <img src={article.image.src} alt={article.image.alt} width="1200" height="800" style={article.image.objectPosition ? { objectPosition: article.image.objectPosition } : undefined} />
            <div className="newsletter-feature-copy">
              <h2>{article.title}</h2>
              <p className="newsletter-feature-category">{article.featureLabel ?? article.industry}</p>
            </div>
          </a>
          <figcaption>
            {article.image.caption}{" "}
            {article.image.modifications && <>{article.image.modifications}{" "}</>}
            <a href={article.image.sourceUrl}>{article.image.credit}</a>
            {article.image.originalSourceUrl && <>{" · "}<a href={article.image.originalSourceUrl}>Original source</a></>}
            {" · "}<a href={article.image.licenseUrl}>{article.image.license}</a>
          </figcaption>
        </figure>
      ))}
    </nav>
  );
}

export function IndustryArticle({ article, index }: { article: NewsletterArticle; index: number }) {
  return (
    <article id={article.id} aria-labelledby={`${article.id}-heading`} className="newsletter-story" tabIndex={-1}>
      <header className="newsletter-story-header">
        <p className="newsletter-eyebrow">{article.industry}</p>
        <h2 id={`${article.id}-heading`}><span>{String(index + 1).padStart(2, "0")}.</span> {article.title}</h2>
        <dl className="newsletter-story-meta">
          {[{ label: "Company", value: article.company }, ...article.metadata].map((item) => (
            <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
          ))}
        </dl>
      </header>
      <section aria-labelledby={`${article.id}-new`}>
        <h3 id={`${article.id}-new`}>What's New?</h3>
        <NewsletterText>{article.whatsNew}</NewsletterText>
      </section>
      <section aria-labelledby={`${article.id}-business`}>
        <h3 id={`${article.id}-business`}>How Is AI Changing the Business?</h3>
        <NewsletterText>{article.business}</NewsletterText>
      </section>
      <section className="newsletter-take" aria-labelledby={`${article.id}-take`}>
        <h3 id={`${article.id}-take`}>My Take</h3>
        <NewsletterText>{article.myTake}</NewsletterText>
      </section>
    </article>
  );
}

export function WorkflowComparison({ comparison }: { comparison: NewsletterIssue["comparison"] }) {
  const icons = [Car, Users, Goal];
  return (
    <section id="transformation" aria-labelledby="transformation-heading" className="newsletter-comparison">
      <h2 id="transformation-heading">{comparison.title}</h2>
      <p className="newsletter-comparison-description">How AI changes traditional business workflows</p>
      <figure aria-labelledby="workflow-caption">
        <div className="newsletter-workflow">
          {comparison.rows.map((row, index) => {
            const Icon = icons[index % icons.length];
            return <div key={row.industry} className="newsletter-workflow-row">
              <h3><Icon aria-hidden="true" />{row.industry}</h3>
              <div className="newsletter-workflow-paths">
                <div className="newsletter-workflow-path newsletter-workflow-before"><h4>Traditional</h4><p>{row.before}</p></div>
                <ArrowRight aria-hidden="true" className="newsletter-workflow-arrow" />
                <div className="newsletter-workflow-path newsletter-workflow-withAI"><h4>AI-enabled</h4><p>{row.withAI}</p></div>
              </div>
              <p className="newsletter-workflow-impact">Business impact: {row.impact}</p>
            </div>;
          })}
        </div>
        <figcaption id="workflow-caption">{comparison.caption}</figcaption>
      </figure>
    </section>
  );
}
