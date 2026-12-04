export interface NewsletterImage {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  originalSourceUrl?: string;
  modifications?: string;
  objectPosition?: string;
  license: string;
  licenseUrl: string;
}

export interface NewsletterArticle {
  id: string;
  industry: string;
  featureLabel?: string;
  tabLabel?: string;
  title: string;
  company: string;
  metadata: { label: string; value: string }[];
  image: NewsletterImage;
  whatsNew: string;
  business: string;
  myTake: string;
}

export interface NewsletterIssue {
  slug: string;
  number: string;
  status: "draft" | "published";
  publishedOn: string;
  edition: string;
  brand: string;
  title: string;
  subtitle: string;
  author: string;
  researchPeriod: string;
  coursework?: string;
  introduction: string;
  articles: NewsletterArticle[];
  comparison: {
    title: string;
    caption: string;
    rows: { industry: string; before: string; withAI: string; impact: string }[];
  };
  conclusion: string;
  references: { id: string; citation: string; url: string }[];
  aiDisclosure: string | null;
}
