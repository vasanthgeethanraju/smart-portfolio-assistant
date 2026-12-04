import { december2026 } from "./2026-12";
import type { NewsletterIssue } from "./types";

// Register future content files here. ISO dates sort without timezone conversion.
export const newsletterIssues: NewsletterIssue[] = [december2026];

export const publishedIssues = newsletterIssues
  .filter((issue) => issue.status === "published")
  .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));

export const findNewsletterIssue = (slug: string | undefined) =>
  newsletterIssues.find((issue) => issue.slug === slug);
