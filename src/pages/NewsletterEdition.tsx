import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowUp, Download, Globe } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeaturedStories, IndustryArticle, NewsletterPanel, NewsletterText, WorkflowComparison } from "@/components/newsletter/NewsletterContent";
import { findNewsletterIssue } from "@/content/newsletter";
import type { NewsletterIssue } from "@/content/newsletter/types";
import { useNewsletterDocument } from "@/hooks/use-newsletter-document";
import NotFound from "./NotFound";
import "@/styles/newsletter.css";

function Edition({ issue }: { issue: NewsletterIssue }) {
  const productionUrl = `https://vasanthgeethanraju.com/newsletter/${issue.slug}`;
  useNewsletterDocument(`${issue.edition} · ${issue.brand} | ${issue.author}`, true);
  const mainRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState(() => {
    const target = window.location.hash.slice(1);
    return issue.articles.find((article) => target === article.id || target.startsWith(`${article.id}-`))?.id ?? "overview";
  });
  const [endnotesOpen, setEndnotesOpen] = useState(() => /^(references|reference-|image-credits|ai-disclosure)/.test(window.location.hash.slice(1)));

  const revealTarget = useCallback((targetId: string, updateHistory = true) => {
    const article = issue.articles.find((item) => targetId === item.id || targetId.startsWith(`${item.id}-`));
    if (article) setActiveTab(article.id);
    else if (["welcome", "transformation", "final-whistle", "newsletter-top"].includes(targetId)) setActiveTab("overview");
    if (/^(references|reference-|image-credits|ai-disclosure)/.test(targetId)) setEndnotesOpen(true);
    if (updateHistory) navigate({ hash: `#${targetId}` });
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }, [issue.articles, navigate]);

  useEffect(() => {
    const syncHash = () => revealTarget(window.location.hash.slice(1) || "newsletter-top", false);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [revealTarget]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = mainRef.current;
        if (!element) return;
        const top = element.getBoundingClientRect().top + window.scrollY;
        const distance = element.offsetHeight - window.innerHeight;
        setProgress(distance > 0 ? Math.round(Math.min(1, Math.max(0, (window.scrollY - top) / distance)) * 100) : 100);
      });
    };
    const observer = new ResizeObserver(update);
    if (mainRef.current) observer.observe(mainRef.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [issue.slug]);

  return (
    <div className="newsletter-page newsletter-edition">
      <div className="newsletter-controls"><Navigation /></div>
      <a className="newsletter-skip" href="#newsletter-content">Skip to newsletter</a>
      <div className="newsletter-reading-progress newsletter-controls" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <div style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <main ref={mainRef} id="newsletter-content" className="newsletter-paper" tabIndex={-1}>
        <div className="newsletter-toolbar newsletter-controls">
          <Link to="/newsletter"><Globe aria-hidden="true" />{issue.brand}<span className="sr-only"> · All editions</span></Link>
          <Button variant="outline" size="sm" aria-label="Print / Save as PDF" onClick={() => window.print()}><Download aria-hidden="true" />PDF</Button>
        </div>
        <div className="newsletter-cover" id="newsletter-top">
          <header className="newsletter-masthead">
            <div className="newsletter-masthead-top"><p>{issue.brand} | Issue {issue.number}</p></div>
            <h1>{issue.title}</h1>
            <p className="newsletter-subtitle">{issue.subtitle}</p>
            <div className="newsletter-byline"><p>{issue.edition} · {issue.author}</p></div>
            <p className="newsletter-research">Research period: {issue.researchPeriod}</p>
            {issue.coursework && <p className="newsletter-coursework">{issue.coursework}</p>}
            {issue.status === "draft" && <p className="newsletter-draft">Editorial draft</p>}
          </header>
          <div className="newsletter-overview">
            <FeaturedStories articles={issue.articles} onSelect={revealTarget} />
          </div>
          <p className="newsletter-print-url mt-4"><a href={productionUrl}>Interactive newsletter: {productionUrl}</a></p>
        </div>

        <Tabs value={activeTab} onValueChange={(value) => {
          setActiveTab(value);
          navigate({ hash: `#${value === "overview" ? "welcome" : value}` }, { replace: true });
        }} className="newsletter-tabs">
          <TabsList aria-label="Newsletter stories" className="newsletter-tabs-list newsletter-controls">
            <TabsTrigger value="overview" id="newsletter-tab-overview" aria-controls="newsletter-welcome-panel newsletter-comparison-panel">Overview</TabsTrigger>
            {issue.articles.map((article) => <TabsTrigger key={article.id} value={article.id} id={`newsletter-tab-${article.id}`} aria-controls={`newsletter-panel-${article.id}`}>{article.tabLabel ?? article.company}</TabsTrigger>)}
          </TabsList>
          <div className="newsletter-body-layout">
          <div className="newsletter-body">
            <div className="newsletter-print-chapter">
              {/* Separate overview panels retain the cover/introduction/article print order. */}
              <NewsletterPanel id="newsletter-welcome-panel" labelledBy="newsletter-tab-overview" hidden={activeTab !== "overview"}>
                <section id="welcome" aria-labelledby="welcome-heading" className="newsletter-welcome" tabIndex={-1}>
                  <h2 id="welcome-heading">Welcome to This Month's Edition!</h2>
                  <NewsletterText>{issue.introduction}</NewsletterText>
                </section>
                <p className="newsletter-story-hint newsletter-controls">Select any of the three stories above to explore the newsletter.</p>
              </NewsletterPanel>
              {issue.articles[0] && (
                <NewsletterPanel id={`newsletter-panel-${issue.articles[0].id}`} labelledBy={`newsletter-tab-${issue.articles[0].id}`} hidden={activeTab !== issue.articles[0].id}>
                  <IndustryArticle article={issue.articles[0]} index={0} />
                </NewsletterPanel>
              )}
            </div>
            {issue.articles.slice(1).map((article, index) => (
              <div key={article.id} className="newsletter-print-chapter">
                <NewsletterPanel id={`newsletter-panel-${article.id}`} labelledBy={`newsletter-tab-${article.id}`} hidden={activeTab !== article.id}>
                  <IndustryArticle article={article} index={index + 1} />
                </NewsletterPanel>
              </div>
            ))}
            <div className="newsletter-print-chapter">
              <NewsletterPanel id="newsletter-comparison-panel" labelledBy="newsletter-tab-overview" hidden={activeTab !== "overview"}>
                <WorkflowComparison comparison={issue.comparison} />
                <section id="final-whistle" aria-labelledby="final-whistle-heading" className="newsletter-conclusion">
                  <h2 id="final-whistle-heading">The Final Whistle</h2>
                  <NewsletterText>{issue.conclusion}</NewsletterText>
                  <p className="newsletter-signature">{issue.author}</p>
                </section>
              </NewsletterPanel>
            </div>
            <nav aria-label="Newsletter information" className="newsletter-info-links newsletter-controls">
              <a href="#references" aria-expanded={endnotesOpen} aria-controls="newsletter-endnotes" onClick={(event) => { event.preventDefault(); revealTarget("references"); }}>References</a>
              <span aria-hidden="true">·</span>
              <a href="#ai-disclosure" aria-expanded={endnotesOpen} aria-controls="newsletter-endnotes" onClick={(event) => { event.preventDefault(); revealTarget("ai-disclosure"); }}>AI Disclosure</a>
              <span aria-hidden="true">·</span><Link to="/about">About the Author</Link>
            </nav>
            <div id="newsletter-endnotes" hidden={!endnotesOpen} className="newsletter-print-chapter newsletter-endnotes">
              <section id="references" aria-labelledby="references-heading" tabIndex={-1}>
                <h2 id="references-heading">References</h2>
                <ol className="newsletter-references">
                  {issue.references.map((reference) => (
                    <li key={reference.id} id={`reference-${reference.id}`}><a href={reference.url}>{reference.citation}<span className="newsletter-reference-url">{reference.url}</span></a></li>
                  ))}
                </ol>
              </section>
              <section id="image-credits" aria-labelledby="image-credits-heading" className="newsletter-image-credits">
                <h3 id="image-credits-heading">Image sources</h3>
                <ul>{issue.articles.map(({ id, image }) => (
                  <li key={id}>
                    <a href={image.sourceUrl}>{image.credit}</a> · <a href={image.licenseUrl}>{image.license}</a>
                    {image.originalSourceUrl && <> · <a href={image.originalSourceUrl}>Original source</a></>}
                    {image.modifications && <> · {image.modifications}</>}
                    <span className="newsletter-print-url">{image.sourceUrl}</span>
                    {image.originalSourceUrl && <span className="newsletter-print-url">{image.originalSourceUrl}</span>}
                  </li>
                ))}</ul>
              </section>
              <section id="ai-disclosure" aria-labelledby="ai-disclosure-heading" className="newsletter-disclosure" tabIndex={-1}>
                <h2 id="ai-disclosure-heading">AI Disclosure</h2>
                {issue.aiDisclosure ? <NewsletterText>{issue.aiDisclosure}</NewsletterText> : <p>Author's AI disclosure pending.</p>}
              </section>
              <footer className="newsletter-footer"><span>{issue.brand} · Issue {issue.number}</span><span>{issue.edition} · {issue.author}</span></footer>
            </div>
          </div>
          </div>
        </Tabs>
      </main>
      {progress > 8 && <Button variant="outline" size="sm" className="newsletter-back-top newsletter-controls" onClick={() => document.getElementById("newsletter-top")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp aria-hidden="true" />Back to top</Button>}
    </div>
  );
}

export default function NewsletterEdition() {
  const { editionId } = useParams();
  const issue = findNewsletterIssue(editionId);
  return issue ? <Edition key={issue.slug} issue={issue} /> : <NotFound />;
}
