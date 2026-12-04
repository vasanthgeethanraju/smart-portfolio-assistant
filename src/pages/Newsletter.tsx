import { Link } from "react-router-dom";
import { Newspaper } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { publishedIssues } from "@/content/newsletter";
import { useNewsletterDocument } from "@/hooks/use-newsletter-document";
import "@/styles/newsletter.css";

export default function Newsletter() {
  useNewsletterDocument("Newsletter · AI in the Real World | Vasanth Geethan Raju");

  return (
    <div className="newsletter-page min-h-screen bg-background">
      <Navigation />
      <a className="newsletter-skip" href="#newsletter-archive">Skip to newsletter editions</a>
      <main id="newsletter-archive" className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-5xl">
          <header className="newsletter-archive-header">
            <p className="newsletter-eyebrow"><Newspaper aria-hidden="true" className="h-5 w-5" /> The newsletter</p>
            <h1>AI in the Real World</h1>
            <p>Commercial AI, everyday life, and my take on what comes next.</p>
            <p className="newsletter-archive-byline">By Vasanth Geethan Raju</p>
          </header>
          <section aria-labelledby="editions-heading">
            <div className="newsletter-archive-label">
              <h2 id="editions-heading">All editions</h2>
              <span>{publishedIssues.length} published {publishedIssues.length === 1 ? "edition" : "editions"} · Newest first</span>
            </div>
            <div className="grid gap-6">
              {publishedIssues.map((issue) => (
                <Card key={issue.slug} className="newsletter-archive-card overflow-hidden">
                  <Link to={`/newsletter/${issue.slug}`} className="newsletter-archive-link">
                    <div className="newsletter-archive-image">
                      {issue.articles[0] && <img src={issue.articles[0].image.src} alt="" width="1200" height="800" />}
                      <span>Issue {issue.number}</span>
                    </div>
                    <div className="newsletter-archive-copy">
                      <p className="newsletter-eyebrow">{issue.edition}</p>
                      <h3>{issue.title}</h3>
                      <p>{issue.subtitle}</p>
                      <span className="newsletter-read">Read this edition</span>
                    </div>
                  </Link>
                  {issue.articles[0] && <p className="newsletter-archive-credit">Photo: <a href={issue.articles[0].image.sourceUrl}>{issue.articles[0].image.credit}</a> · <a href={issue.articles[0].image.licenseUrl}>{issue.articles[0].image.license}</a></p>}
                </Card>
              ))}
              {publishedIssues.length === 0 && <p>The first edition is on its way.</p>}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
