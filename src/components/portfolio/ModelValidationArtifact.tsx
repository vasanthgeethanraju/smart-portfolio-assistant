import { BookOpen, CheckCircle2, ClipboardCheck, Download, FileText, Github, ListChecks, SearchCheck, ShieldCheck, Target, Wrench } from "lucide-react";
import { ArtifactSection } from "./ArtifactSection";
import { ArtifactLearning } from "./ArtifactLearning";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { modelValidationArtifact } from "@/content/model-validation";

export function ModelValidationArtifact() {
  const artifact = modelValidationArtifact;

  return (
    <article id="artifact-5" aria-labelledby="artifact-5-heading" className="scroll-mt-24">
      <Card className="overflow-hidden shadow-md">
        <header className="p-6 sm:p-8 border-b border-border bg-secondary/30">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="secondary">Workshop 5</Badge>
            <span className="text-sm text-foreground/70">Assignment 5.3 · Retrospective project review</span>
          </div>
          <p className="text-sm font-medium text-accent mb-2">Artifact 5</p>
          <h2 id="artifact-5-heading" className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight">{artifact.title}</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Reviewing a skin-disease classification project's evaluation, with a
            focus on independent testing, error analysis, fairness, and responsible AI use.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Model evaluation", "Validation gaps", "Error analysis", "Responsible AI"].map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}
          </div>
        </header>

        <div className="p-6 sm:p-8">
          <ArtifactSection id="artifact-5-introduction" title="Introduction" icon={<BookOpen className="h-5 w-5" />}>
            <p>
              For Assignment 5.3, I evaluated a skin-disease classification project
              from my first master's degree at Boise State University. Mucun Tian
              and I co-authored the original CS597 report in 2018; this validation
              review is my individual AIML-500 work.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-description" title="Description" icon={<FileText className="h-5 w-5" />}>
            <p>
              I reviewed three models trained on 877 DermNet NZ images covering
              acne, rosacea, and vitiligo. My seven-page report evaluates the saved
              evidence and recommends improvements; it contains no new model experiments.
            </p>
            <p>
              <strong className="text-foreground">Intended audience:</strong>{" "}
              Software engineers, hiring managers, and AI/ML students assessing model reliability.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-objective" title="Objective" icon={<Target className="h-5 w-5" />}>
            <p>
              My goal was to assess the evaluation approach and identify gaps in
              data splitting, error analysis, fairness, privacy, and monitoring.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-process" title="Process" icon={<ListChecks className="h-5 w-5" />}>
            <ol className="list-decimal pl-5 space-y-3">
              <li>I reviewed the original report, README, notebook code, and saved outputs.</li>
              <li>I checked data splits, image counts, validation configuration, and VGG preprocessing and output activation.</li>
              <li>I documented the findings and proposed improvements using course learning and the cited sources.</li>
            </ol>
            <p className="text-sm">
              Completed work: source review and written evaluation. Model changes
              and additional validation remain recommendations.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-findings" title="Key Findings" icon={<ClipboardCheck className="h-5 w-5" />}>
            <h4 id="artifact-5-results-heading" className="font-semibold text-foreground">Historical saved results</h4>
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Historical model evaluation outputs reported in Assignment 5.3 and corroborated in the saved notebook.</caption>
                <thead className="bg-secondary/50 text-foreground">
                  <tr><th scope="col" className="p-4 font-semibold">Model</th><th scope="col" className="p-4 font-semibold">Saved accuracy</th></tr>
                </thead>
                <tbody>
                  {artifact.historicalResults.map((result) => (
                    <tr key={result.model} className="border-t border-border">
                      <th scope="row" className="p-4 font-medium text-foreground">{result.model}</th>
                      <td className="p-4 tabular-nums">{result.accuracy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              These are historical notebook outputs, not Assignment 5.3 experiments.
              The custom CNN ran for 25 epochs. Evaluation conditions across models
              are not established as identical, and the scores do not prove
              independent generalization or clinical reliability.
            </p>

            <h4 id="artifact-5-review-heading" className="pt-3 font-semibold text-foreground">Validation review: evidence and recommendations</h4>
            <p id="artifact-5-review-help" className="text-sm">On smaller screens, scroll the table horizontally to read each recommendation.</p>
            <div role="region" aria-labelledby="artifact-5-review-heading" aria-describedby="artifact-5-review-help" tabIndex={0} className="overflow-x-auto rounded-lg border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <caption className="sr-only">Actual findings from the historical source review and proposed improvements, which have not been implemented for this update.</caption>
                <thead className="bg-secondary/50 text-foreground">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Review finding</th>
                    <th scope="col" className="p-4 font-semibold">Recorded evidence</th>
                    <th scope="col" className="p-4 font-semibold">What I would change</th>
                  </tr>
                </thead>
                <tbody>
                  {artifact.findings.map((finding) => (
                    <tr key={finding.topic} className="border-t border-border align-top">
                      <th scope="row" className="p-4 font-medium text-foreground">{finding.topic}</th>
                      <td className="p-4 leading-relaxed">{finding.evidence}</td>
                      <td className="p-4 leading-relaxed">{finding.recommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure className="overflow-hidden rounded-lg border border-border">
              <img src="/artifacts/model-validation-dataset.png" alt="Original dataset table: acne has 246 images, rosacea 255, and vitiligo 376, for 877 images in total." width={1185} height={270} loading="lazy" className="w-full h-auto" />
              <figcaption className="border-t border-border p-4 text-sm text-foreground/70">
                Original dataset table, Tian and Raju (2018, p. 3, Table 1),
                extracted unchanged from my Assignment 5.3 report.
              </figcaption>
            </figure>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-limitations" title="Challenges and Limitations" icon={<SearchCheck className="h-5 w-5" />}>
            <ul className="list-disc pl-5 space-y-3">
              <li><strong className="text-foreground">Limited scope:</strong> three conditions and a small dataset, without independent clinical validation.</li>
              <li><strong className="text-foreground">Reproduction:</strong> I reviewed archived outputs; a fresh run and current-environment compatibility remain unverified.</li>
            </ul>
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                <div>
                  <h4 className="font-semibold text-foreground">Recommended future work</h4>
                  <p className="mt-2 text-sm">
                    I recommend image-quality, consent, and licensing checks,
                    followed by the evaluations above. My report proposes weekly
                    input-quality checks and monthly reviews with engineers and
                    dermatologists using verified labels. Clinical use would
                    require independent clinical validation and medical oversight.
                  </p>
                </div>
              </div>
            </div>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-tools" title="Tools and Technologies Used" icon={<Wrench className="h-5 w-5" />}>
            <div className="flex flex-wrap gap-2">{artifact.tools.map((tool) => <Badge key={tool} variant="secondary">{tool}</Badge>)}</div>
            <p>
              The original project used Python, TensorFlow, and Keras; GitHub hosts
              the files. For my review, I used ChatGPT to help inspect files,
              identify gaps, and organize and edit the report in Microsoft Word.
              The report retains my AI disclosure and prompts.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-value-proposition" title="Value Proposition" icon={<Target className="h-5 w-5" />}>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Unique Value</h4>
              <p>I reassessed my co-authored project using its saved code and outputs, separating recorded performance from the evidence still needed.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Relevance</h4>
              <p>This review applies my software engineering and QA background to evidence-based model assessment and responsible deployment decisions.</p>
            </div>
          </ArtifactSection>

          <ArtifactSection id="artifact-5-references" title="References" icon={<BookOpen className="h-5 w-5" />}>
            <p className="text-sm">The six sources cited in my original Assignment 5.3 report.</p>
            <ul className="space-y-3 list-disc pl-5 break-words text-sm">
              {artifact.references.map((reference) => (
                <li key={reference.citation}>
                  {reference.href ? (
                    <a href={reference.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:opacity-80">
                      {reference.citation}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : reference.citation}
                </li>
              ))}
            </ul>
          </ArtifactSection>

          <ArtifactLearning artifactNumber={5} />
          <ArtifactSection id="artifact-5-actual-artifact" title="The Actual Artifact" icon={<FileText className="h-5 w-5" />}>
            <div className="rounded-lg border border-border bg-secondary/30 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <FileText aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-foreground">5.3 Model Validation and Verification</h4>
                  <p className="mt-1 text-sm">Original Word document (.docx) · 7 pages</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {["My assessment of the original co-authored project", "Historical results, proposed improvements, references, and AI disclosure"].map((item) => (
                  <li key={item} className="flex items-start gap-2"><CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" /><span>{item}</span></li>
                ))}
              </ul>
              <Button asChild className="mt-5 h-auto min-h-10 max-w-full whitespace-normal bg-accent py-3 text-left text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent">
                <a href={artifact.document.href} download={artifact.document.filename}><Download aria-hidden="true" /><span>Download completed Word document</span></a>
              </Button>
            </div>
            <div className="flex flex-col items-start gap-3 pt-2 text-sm">
              <a href={artifact.repositoryHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-accent underline-offset-4 hover:underline"><Github aria-hidden="true" className="h-4 w-4 shrink-0" />View original project on GitHub<span className="sr-only"> (opens in a new tab)</span></a>
              <a href={artifact.notebookHref} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">Read the saved notebook and outputs<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </ArtifactSection>
        </div>
      </Card>
    </article>
  );
}
