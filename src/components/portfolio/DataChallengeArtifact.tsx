import { BookOpen, CheckCircle2, Database, Download, FileText, ListChecks, Scale, ShieldCheck, Target, Wrench } from "lucide-react";
import { ArtifactSection } from "./ArtifactSection";
import { ArtifactLearning } from "./ArtifactLearning";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { dataChallengeArtifact } from "@/content/data-challenge";

const scenarioIcons = [Database, Scale, ShieldCheck];

export function DataChallengeArtifact() {
  const artifact = dataChallengeArtifact;

  return (
    <article id="artifact-4" aria-labelledby="artifact-4-heading" className="scroll-mt-24">
      <Card className="overflow-hidden shadow-md">
        <header className="p-6 sm:p-8 border-b border-border bg-secondary/30">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="secondary">Workshop 4</Badge>
            <span className="text-sm text-foreground/70">Assignment 4.3 · Data challenge exercise</span>
          </div>
          <p className="text-sm font-medium text-accent mb-2">Artifact 4</p>
          <h2 id="artifact-4-heading" className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight">{artifact.title}</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Exploring how data quality, privacy, fairness, and model performance
            influence responsible AI decisions.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Data quality", "Fairness", "Privacy & governance", "Model validation"].map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}
          </div>
        </header>

        <div className="p-6 sm:p-8">
          <ArtifactSection id="artifact-4-introduction" title="Introduction" icon={<BookOpen className="h-5 w-5" />}>
            <p>
              I entered my professor's Data Challenge Scenarios prompt into
              ChatGPT and worked through three scenarios, explaining my decisions
              and reconsidering them as new challenges emerged.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-description" title="Description" icon={<FileText className="h-5 w-5" />}>
            <p>
              I considered customer-review data cleaning, hiring fairness, and
              hospital collaboration. These were conceptual decisions, not
              implemented models or privacy controls.
            </p>
            <p>
              My four-page Word report contains the AI-generated practice summary
              and my personal reflection, rather than a full conversation transcript.
            </p>
            <p>
              <strong className="text-foreground">Intended audience:</strong>{" "}
              AI/ML students, software engineers, and people interested in responsible AI.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-objective" title="Objective" icon={<Target className="h-5 w-5" />}>
            <p>
              My goal was to weigh data quality, privacy, security, reliability,
              fairness, and governance when deciding whether an AI system is
              ready for use.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-process" title="Process" icon={<ListChecks className="h-5 w-5" />}>
            <h4 className="font-semibold text-foreground">My Three-Scenario Decision Journey</h4>
            <ol className="grid gap-4 sm:grid-cols-2 pt-1">
              {artifact.scenarios.map((scenario, index) => {
                const Icon = scenarioIcons[index];
                return (
                  <li key={scenario.number} className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-secondary/20 p-5">
                    <span aria-hidden="true" className="absolute right-4 top-3 text-5xl font-bold tracking-tight text-accent/15">{scenario.number}</span>
                    <div aria-hidden="true" className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium uppercase tracking-wider text-foreground/60">Scenario {scenario.number}</p>
                    <h5 className="mt-1 font-semibold text-foreground">{scenario.title}</h5>
                    <dl className="mt-3 mb-4 space-y-4 text-sm leading-relaxed">
                      {[
                        ["Challenge", scenario.challenge],
                        ["My Approach", scenario.approach],
                      ].map(([label, text]) => (
                        <div key={label}>
                          <dt className="font-semibold text-foreground">{label}</dt>
                          <dd className="mt-1">{text}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-auto border-t border-border pt-3 text-sm">
                      <p className="font-semibold text-foreground">Key Tradeoff</p>
                      <p className="mt-1">{scenario.learned}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <aside aria-labelledby="artifact-4-insight-heading" className="rounded-xl border border-accent/30 bg-accent/5 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">Later takeaway · Validation</p>
                  <h4 id="artifact-4-insight-heading" className="font-semibold text-lg leading-snug text-foreground">High accuracy at one hospital doesn’t guarantee reliable performance at another.</h4>
                  <p className="mt-3 text-sm leading-relaxed">
                    I proposed investigating dataset differences. Before changing
                    a model, I would compare data quality and distributions, then
                    validate whether a shared model suits each hospital.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Federated learning alone does not guarantee privacy. Access
                    controls and governance must define who trains or uses the
                    model, for what purpose, and who is accountable.
                  </p>
                </div>
              </div>
            </aside>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-tools" title="Tools and Technologies Used" icon={<Wrench className="h-5 w-5" />}>
            <div className="flex flex-wrap gap-2">
              {artifact.tools.map((tool) => <Badge key={tool} variant="secondary">{tool}</Badge>)}
            </div>
            <p>
              I used ChatGPT for the interactive scenarios and practice summary,
              and Microsoft Word to document the summary and my reflection.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-value-proposition" title="Value Proposition" icon={<Target className="h-5 w-5" />}>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Unique Value</h4>
              <p>
                My responses show how I weighed tradeoffs and changed my position
                when new evidence challenged an initial decision.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Relevance</h4>
              <p>
                This decision-making approach connects my QA background to
                responsible deployment, validation, and continuous monitoring.
              </p>
            </div>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-references" title="References" icon={<BookOpen className="h-5 w-5" />}>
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

          <ArtifactLearning artifactNumber={4} />
          <ArtifactSection id="artifact-4-actual-artifact" title="The Actual Artifact" icon={<FileText className="h-5 w-5" />}>
            <div className="rounded-lg border border-border bg-secondary/30 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <FileText aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-foreground">4.3 Data Challenge Scenarios</h4>
                  <p className="mt-1 text-sm">Original Word document (.docx) · 4 pages</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {["AI-generated practice summary of the three scenarios", "My personal reflection on the exercise"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-5 h-auto min-h-10 max-w-full whitespace-normal bg-accent py-3 text-left text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent">
                <a href={artifact.document.href} download={artifact.document.filename}>
                  <Download aria-hidden="true" /> <span>Download completed Word document</span>
                </a>
              </Button>
            </div>
          </ArtifactSection>
        </div>
      </Card>
    </article>
  );
}
