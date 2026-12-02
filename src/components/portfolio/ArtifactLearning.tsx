import { Lightbulb } from "lucide-react";
import { ArtifactSection } from "./ArtifactSection";
import { artifactLessons } from "@/content/artifact-learning";

export function ArtifactLearning({ artifactNumber }: { artifactNumber: keyof typeof artifactLessons }) {
  return (
    <ArtifactSection id={`artifact-${artifactNumber}-what-i-learned`} title="What I Learned" icon={<Lightbulb className="h-5 w-5" />}>
      <p>{artifactLessons[artifactNumber]}</p>
    </ArtifactSection>
  );
}
