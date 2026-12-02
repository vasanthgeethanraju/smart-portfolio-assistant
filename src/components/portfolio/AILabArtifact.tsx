import { ArrowUpRight, BookOpen, Bot, Download, FileText, FlaskConical, ListChecks, Maximize2, Target, Wrench } from "lucide-react";
import { ArtifactSection } from "./ArtifactSection";
import { ArtifactLearning } from "./ArtifactLearning";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { aiLabArtifact } from "@/content/ai-lab";

export function AILabArtifact() {
  const lab = aiLabArtifact;

  return (
    <article id="artifact-2" aria-labelledby="artifact-2-heading" className="scroll-mt-24">
      <Card className="overflow-hidden shadow-md">
        <header className="p-6 sm:p-8 border-b border-border bg-secondary/30">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="secondary">Workshop 1</Badge>
            <span className="text-sm text-foreground/70">Assignment 1.4 · AI Lab</span>
          </div>
          <p className="text-sm font-medium text-accent mb-2">Artifact 2</p>
          <h2 id="artifact-2-heading" className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight">{lab.title}</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            From comparing AI-generated messages to building, testing, and improving
            a match-day assistant for a supporters club.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Design thinking", "Prompt design", "Chatbot testing"].map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}
          </div>
        </header>

        <div className="p-6 sm:p-8">
          <ArtifactSection id="artifact-2-introduction" title="Introduction" icon={<BookOpen className="h-5 w-5" />}>
            <p>
              I explored AI writing and research tools, then built a chatbot
              prototype for our FC Barcelona supporters club in San Francisco.
              I focused on friendly match-day announcements and clear watch-party information.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-description" title="Description" icon={<FileText className="h-5 w-5" />}>
            <p>
              My Word report includes three AI experiments, five design-thinking
              phases, chatbot development, testing, and privacy considerations,
              supported by 21 figures.
            </p>
            <p>
              The Chatbase prototype drafts WhatsApp announcements and answers
              venue, kickoff, and +1 guest questions using organizer-provided
              information. All match details are fictional test data.
            </p>
            <p>
              <strong className="text-foreground">Intended audience:</strong>{" "}
              AI/ML students, software engineers, and community organizers.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-objective" title="Objective" icon={<Target className="h-5 w-5" />}>
            <p>
              My goal was to compare AI tools and build an assistant that uses
              supplied event details, asks for missing information, and prepares
              friendly drafts for organizer approval.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-process" title="Process" icon={<ListChecks className="h-5 w-5" />}>
            <ol className="space-y-5 list-decimal pl-5">
              {lab.process.map((step) => (
                <li key={step.title} className="pl-1">
                  <h4 className="font-semibold text-foreground">{step.title}</h4>
                  <p className="mt-1">{step.description}</p>
                </li>
              ))}
            </ol>

            <section id="artifact-2-testing" aria-labelledby="artifact-2-testing-heading" className="scroll-mt-24 pt-4">
              <h4 id="artifact-2-testing-heading" className="font-semibold text-foreground mb-3">Testing and Improvements</h4>
              <p className="mb-4">
                I revised the instructions to improve a formal tone and remove
                emojis after the required closing phrase. Retesting the original
                prompt produced an announcement ending with "Visca Barça!" as intended.
              </p>
              <p className="text-sm mb-4">
                Six qualitative checks using fictional scenarios, including the retest.
              </p>
              <div className="space-y-3">
                {lab.tests.map((test) => (
                  <div key={test.scenario} className="rounded-lg border border-border p-4">
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <p className="font-medium text-foreground">{test.scenario}</p>
                      <Badge variant="secondary" className="whitespace-normal">{test.outcome}</Badge>
                    </div>
                    <p className="mt-2 text-sm">{test.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm">
                The guest-policy and unconfirmed-watch-party tests passed: the
                assistant used supplied policies and acknowledged missing details.
                In the separate ChatGPT experiment, one of three responses used
                five emojis despite a limit of three.
              </p>
              <div className="mt-4 rounded-lg border border-border bg-secondary/30 p-4">
                <h5 className="font-semibold text-foreground mb-2">Future Improvement</h5>
                <p className="text-sm">
                  Based on peer feedback, I plan to test the chatbot with actual
                  supporters-club organizers using realistic match-day questions.
                </p>
              </div>
            </section>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-tools" title="Tools and Technologies Used" icon={<Wrench className="h-5 w-5" />}>
            <div className="flex flex-wrap gap-2">
              {lab.tools.map((tool) => <Badge key={tool} variant="secondary">{tool}</Badge>)}
            </div>
            <p>
              I used ChatGPT for comparisons and documentation support, Writing
              Assistant by Mohammed for message refinement, STORM for research,
              and Chatbase for the prototype. I explored Poe before choosing Chatbase.
            </p>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-value-proposition" title="Value Proposition" icon={<Target className="h-5 w-5" />}>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Unique Value</h4>
              <p>
                I turned a supporters-club communication need into a prototype
                with recorded tests, instruction changes, and screenshot evidence.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Relevance</h4>
              <p>
                This work connects prompt design, user needs, and knowledge-source
                configuration to practical software testing and human review.
              </p>
            </div>
          </ArtifactSection>

          <ArtifactSection id="artifact-2-references" title="References" icon={<BookOpen className="h-5 w-5" />}>
            <p className="text-sm">References from my original AI Lab document.</p>
            <ul className="space-y-3 list-disc pl-5 break-words text-sm">
              {lab.references.map((reference) => (
                <li key={reference.href}>
                  <a href={reference.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:opacity-80">
                    {reference.citation}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </ArtifactSection>

          <ArtifactLearning artifactNumber={2} />
          <ArtifactSection id="artifact-2-actual-artifact" title="The Actual Artifact" icon={<FlaskConical className="h-5 w-5" />}>
            <div className="rounded-lg border border-border bg-secondary/30 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <FileText aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                <div className="min-w-0">
                  <h4 className="font-semibold text-foreground">My completed AI Lab</h4>
                  <p className="mt-1 text-sm">Assignment 1.4 · Original Word document (.docx) · 3.6 MB · 21 figures</p>
                </div>
              </div>
              <p className="mt-4 text-sm">
                The full lab preserves the prompts, setup, tests, reflections, and references.
              </p>
              <Button asChild className="mt-4 h-auto min-h-10 max-w-full whitespace-normal bg-accent py-3 text-left text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent">
                <a href={lab.document.href} download={lab.document.filename}>
                  <Download aria-hidden="true" /> <span>Download completed AI Lab (Word)</span>
                </a>
              </Button>
            </div>

            <div className="pt-3">
              <h4 className="font-semibold text-foreground mb-2">Evidence from my tests</h4>
              <p className="text-sm mb-4">Original screenshots from the lab. Select an image to enlarge it.</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {lab.evidence.map((item) => (
                  <figure key={item.src} className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
                    <Dialog>
                      <DialogTrigger asChild>
                        <button type="button" aria-label={`Enlarge screenshot: ${item.title}`} className="group relative block w-full bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                          <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="w-full h-auto" />
                          <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md border border-border bg-background/95 p-2 text-foreground group-hover:text-accent">
                            <Maximize2 className="h-4 w-4" />
                          </span>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto p-5 sm:p-6">
                        <DialogTitle className="pr-7 leading-snug">{item.title}</DialogTitle>
                        <DialogDescription>{item.caption}</DialogDescription>
                        <img src={item.src} alt={item.alt} width={item.width} height={item.height} className="mx-auto h-auto w-full max-w-md rounded-lg" />
                      </DialogContent>
                    </Dialog>
                    <figcaption className="p-4 text-sm">
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="mt-2 text-foreground/70">{item.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-5">
              <Bot aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h4 className="font-semibold text-foreground">FC Barcelona Fan Assistant demo</h4>
                <p className="mt-1 text-sm">
                  The externally hosted preview uses fictional event details.
                  Recorded results remain in the report and screenshots above.
                </p>
                <a href={lab.demoHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
                  Open Chatbase demo <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </ArtifactSection>
        </div>
      </Card>
    </article>
  );
}
