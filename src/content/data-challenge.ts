// Source: Vasanth's original 4.3 Data Challenge Scenarios Word document.
// Vasanth confirmed he entered his professor's prompt into ChatGPT for the exercise.
// It contains an AI-generated practice summary and his personal reflection,
// rather than a full interaction transcript or an independent instructor grade.
export const dataChallengeArtifact = {
  title: "Data Challenge Scenarios",
  document: {
    href: "/artifacts/raju-data-challenge-scenarios.docx",
    filename: "Raju_Vasanth_Geethan_4.3_Data_Challenge_Scenarios.docx",
  },
  tools: ["ChatGPT", "Microsoft Word"],
  // Prompt authorship and publication date are not established by the report.
  references: [
    {
      citation: "Data challenge scenarios [Course assignment prompt for Assignment 4.3]. (n.d.). AIML-500: Machine Learning Fundamentals, Indiana Wesleyan University.",
      href: null,
    },
    {
      citation: "OpenAI. (n.d.). ChatGPT [Large language model].",
      href: "https://chatgpt.com/",
    },
  ],
  scenarios: [
    {
      number: "01",
      title: "Data Quality and Cleaning",
      challenge: "Prepare 800,000 customer reviews containing duplicates, missing information, inconsistent formats, languages, emojis, and spam.",
      approach: "I proposed inspecting the reviews, retaining useful multilingual data, comparing before and after cleaning, and using a 70/15/15 train/validation/test split.",
      learned: "Removing messy reviews can also remove useful representation.",
    },
    {
      number: "02",
      title: "Fairness in AI Hiring",
      challenge: "Evaluate hiring recommendations affected by different GPA systems, university recognition, and historical gender bias.",
      approach: "I first suggested comparison with human recruiters. After examining higher rejection rates for qualified women, I rejected deployment and proposed better training-data representation and model comparisons.",
      learned: "Past human decisions can carry bias; matching them is not enough.",
    },
    {
      number: "03",
      title: "Privacy, Security, and Governance",
      challenge: "Hospitals need to collaborate while protecting patient records and addressing differences in model performance.",
      approach: "I suggested standardizing medical codes, access controls, and shared-model training without moving raw records. I then supported federated learning with privacy safeguards, governance, and investigation of hospital performance differences.",
      learned: "Collaboration must balance local data protection with reliable shared-model performance.",
    },
  ],
};
