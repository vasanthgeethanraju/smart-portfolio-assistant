import { BookOpen, CheckCircle2, Database, Download, FileText, ListChecks, Scale, ShieldCheck, Target, Wrench } from "lucide-react";
import { ArtifactSection } from "./ArtifactSection";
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
              For Assignment 4.3, I entered my professor's Data Challenge Scenarios
              prompt into ChatGPT. ChatGPT acted as an interactive instructor and
              guided me through three scenarios involving data quality, fairness,
              and privacy. I had to explain my decisions, respond to challenges,
              and consider the consequences of different AI/ML approaches.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-description" title="Description" icon={<FileText className="h-5 w-5" />}>
            <p>
              The ChatGPT exercise covered preparing a customer-review dataset,
              evaluating fairness in AI-assisted hiring, and protecting patient
              information while collaborating across hospitals. These were
              conceptual decisions in an interactive exercise.
            </p>
            <p>
              My original four-page Word document for AIML-500 Machine Learning
              Fundamentals, Workshop 4, Assignment 4.3, contains the AI-generated
              practice summary and my personal reflection, rather than a complete
              conversation transcript.
            </p>
            <p>
              <strong className="text-foreground">Intended audience:</strong>{" "}
              AI/ML students, software engineers, and people interested in
              responsible AI. The scenario summaries explain my approach and
              learning, with the original coursework available for download.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-objective" title="Objective" icon={<Target className="h-5 w-5" />}>
            <p>
              Understand how data quality, privacy, security, model reliability,
              fairness, and governance influence real-world AI/ML decisions.
              The exercise challenged me to consider representation, false rejections,
              and potential harm alongside overall accuracy, and to connect deployment
              decisions to investigation and validation.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-process" title="Process" icon={<ListChecks className="h-5 w-5" />}>
            <h4 className="font-semibold text-foreground">My Three-Scenario Decision Journey</h4>
            <p className="text-sm">
              Each card summarizes the challenge, my approach during the ChatGPT
              interaction, and what I learned from the exercise.
            </p>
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
                      <p className="font-semibold text-foreground">What I Learned</p>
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
                    My recorded proposal was to investigate dataset differences when
                    performance varied between hospitals. A validation-focused approach
                    would compare data quality and distributions before selecting model
                    changes, then validate whether a shared model remains suitable
                    across the hospitals where it will be used.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Federated learning still needs additional privacy protections and
                    access controls. Governance should clarify who may train or use
                    the model, for what purpose, and who is accountable. These are
                    considerations for responsible deployment, rather than controls
                    implemented or tested in this exercise.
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
              I entered the professor-provided prompt into ChatGPT, which guided me
              through three interactive data challenge scenarios and generated a
              personalized practice summary. I used Microsoft Word to document
              the summary and my personal reflection.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-4-value-proposition" title="Value Proposition" icon={<Target className="h-5 w-5" />}>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Unique Value</h4>
              <p>
                This artifact shows how I worked through three practical AI/ML
                challenges, explained my decisions, and reconsidered them as new
                concerns emerged. It highlights my reasoning about data quality,
                fairness, and privacy rather than just selecting a technical solution.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Relevance</h4>
              <p>
                As a software engineer with a QA background, I know testing and
                validation are important. This exercise helped me think beyond
                overall accuracy and consider fairness, privacy, security, and
                how AI decisions can affect real people.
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
