# Newsletter maintenance

The newsletter lives inside the existing Vite / React / TypeScript portfolio.
It reuses React Router, Navigation, Button, Card, Tabs, React Markdown, remark-gfm,
and lucide-react. It adds no dependencies or services.

## Files

- `src/content/newsletter/types.ts`: the edition, article, image, and workflow types.
- `src/content/newsletter/2026-12.ts`: Issue 01, including the author's supplied
  copy, research period, six references, AI disclosure, and image credits.
- `src/content/newsletter/index.ts`: the edition registry and publication ordering.
- `src/pages/Newsletter.tsx`: the published-edition archive at `/newsletter`.
- `src/pages/NewsletterEdition.tsx`: the shared edition renderer and reading controls.
- `src/components/newsletter/NewsletterContent.tsx`: featured cards, article
  sections, Markdown rendering, and the HTML/CSS workflow comparison.
- `src/hooks/use-newsletter-document.ts`: page titles, direct section links, and
  route-scoped scrolling / print classes, removed when leaving the newsletter.
- `src/styles/newsletter.css`: scoped screen styles and named Letter print rules.
- `public/newsletter/2026-12/`: the three locally served issue photographs.

The only changes to existing application code are route registration in
`src/App.tsx`, the Newsletter navigation link, and the static navigation fallback
in `index.html`. Existing portfolio pages and backend integrations are retained.

## Add an edition

1. Copy `src/content/newsletter/2026-12.ts` to the new month, for example
   `2027-01.ts`. Rename its exported constant to `january2027`.
2. Update its unique `slug` (`2027-01`), issue number, publication date
   (`YYYY-MM-DD`), edition label, author, title, subtitle, and research period.
   The optional `coursework` line can be removed for future non-assignment editions.
3. Replace the introduction, articles, comparison rows, conclusion, references,
   and disclosure. Text fields accept Markdown, including links, emphasis,
   lists, and paragraphs separated by blank lines. Raw HTML is not rendered.
   Use unique article IDs and reference IDs within each issue. Optional
   `featureLabel` and `tabLabel` keep card categories and tab labels concise.
   Each comparison row contains `industry`, `before`, `withAI`, and `impact`.
4. Put reuse-permitted images in `public/newsletter/2027-01/` and update each
   image's source path, accurate alternative text, caption, photographer/source,
   source URL, and license name/URL. Record cropping or other required changes
   in the caption. Contextual photographs should not imply they are product
   screenshots or depict the event being reported.
5. Import the new constant in `src/content/newsletter/index.ts` and add it to
   `newsletterIssues`. No route or rendering changes are necessary.
6. Set `status: "published"` when ready. The archive automatically sorts
   published issues by `publishedOn`, newest first. `draft` only hides an issue
   from the archive; its direct route remains available and shows a draft label.
   This is a static website, so draft content is not private.
7. Review the page at `/newsletter/2027-01`, check narrow mobile widths, run
   `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, and `npm run build`.

## Export the assignment PDF

Open `/newsletter/2026-12` and select **Print / Save as PDF**. In Chrome choose
Save as PDF, US Letter, portrait, 100% scale, and turn off browser headers and
footers. Keep background graphics on for the navy masthead and tinted My Take
sections. Use the CSS-defined margins; custom margins or scaling can change
pagination. No PDF service or subscription is used.

The print CSS hides the portfolio navigation, reading controls, tabs, and
toast containers. It keeps all article text, image credits, full research URLs,
references, and the author's AI disclosure visible, with clickable PDF links.
It forces a light paper background even if the portfolio is in dark mode.

The screen layout follows the supplied interactive reference: an inset navy
masthead, three portrait image cards, Overview / Zoox / Joveo / Kognia tabs,
and colored Traditional / AI-enabled workflow comparisons. On narrow screens,
the story cards become compact rows. Full author copy remains intact.

The existing Radix Tabs component provides keyboard navigation with arrow keys,
Home, and End. Clicking a featured card selects its tab, updates the section URL,
and scrolls to and focuses the article. Direct links and browser Back also reveal
the correct story. Footer links reveal References and AI Disclosure; About the
Author opens the existing About page.

All panels remain mounted once. Print rules reveal every panel and the endnotes
even when they are hidden on screen, so **PDF always contains the entire issue**
regardless of the selected tab. No content is duplicated for printing.

A verified export of Issue 01 is saved as
[`newsletter-2026-12.pdf`](newsletter-2026-12.pdf). Regenerate it after any
content or layout changes; the website's Print button always uses current content.

Issue 01 targets six pages:

1. Masthead and three featured story cards.
2. Welcome and Zoox.
3. Joveo Tandem.
4. Kognia Sports Intelligence.
5. Illustrative workflow comparison and The Final Whistle.
6. References, image sources, and AI disclosure.

The first article shares a print chapter with the introduction. Each subsequent
article starts a new chapter, followed by comparison/conclusion and endnotes.
There are no fixed page heights or clipping rules: longer future editions may
continue onto extra pages. Check each new edition in print preview and adjust
scoped print spacing if necessary. Never shorten the author's copy just to fit.

## Image provenance

All images are downloaded locally so printing does not depend on a third-party
image server. The design reference is recreated with HTML/CSS; its embedded
imagery and product screenshots are not used as source assets.

- **Zoox photograph:** Victor Svistunov,
  [Unsplash source](https://unsplash.com/photos/autonomous-vehicle-driving-on-a-city-street-WHVn6Qid6Hs),
  [Unsplash License](https://unsplash.com/license). Las Vegas contextual image,
  resized for the website and cropped by CSS.
- **Workplace photograph:** Glenn Carstens-Peters,
  [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Person_using_macbook.jpg),
  [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
  Resized and cropped for display; not a Tandem screenshot.
- **Messi photograph:** Hugo Pérez Marsol,
  “Barça 6 - PSG 1; Dimecres 8 de març de 2017,”
  [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Bar%C3%A7a_6_-_PSG_1;_Dimecres_8_de_mar%C3%A7_de_2017_-_33299590596.jpg),
  [original Flickr source](https://www.flickr.com/photos/hugoperezmarsol/33299590596/),
  [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
  Downloaded from Commons and resized to 1200 × 900 JPEG at quality 82 with
  `sips`. The existing card crops it for display at `object-position: 25% 50%`.

The workflow graphic is a labeled, illustrative synthesis of the author's
articles. It contains no invented statistics or purported vendor architecture.

## Verification notes

Issue 01 has been browser-checked at 320, 380, 390, 678, 768, 1024, and 1440 pixels
in light and dark themes, including feature anchors, keyboard tabs, browser Back,
deep links, reading progress, back to top, footer and archive links, and existing
portfolio routes. The PDF is checked from every tab with endnotes closed
for Letter size, complete supplied copy, six-page pagination, and print margins.

Repository-wide lint currently reports three pre-existing errors in
`src/components/ui/command.tsx`, `src/components/ui/textarea.tsx`, and
`supabase/functions/chat/index.ts`. The newsletter files and route/navigation
changes pass targeted ESLint. Existing build warnings concern the Browserslist
data age and bundle size.
