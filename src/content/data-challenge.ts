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
      approach: "Inspect the reviews first, retain potentially useful multilingual reviews, compare the dataset before and after cleaning, and use a 70/15/15 train/validation/test split as proposed in the exercise.",
      learned: "Cleaning is not just about removing messy data. I also need to consider representation and evaluate performance across different groups.",
    },
    {
      number: "02",
      title: "Fairness in AI Hiring",
      challenge: "Evaluate hiring recommendations affected by different GPA systems, university recognition, and historical gender bias.",
      approach: "I initially considered comparing AI recommendations with human recruiters. After examining higher rejection rates for qualified women, I changed my position, rejected deployment, and proposed improving representation in the training data and comparing the original and revised models.",
      learned: "Agreement with past human decisions does not guarantee fairness. Accuracy alone can hide unfair outcomes for qualified candidates.",
    },
    {
      number: "03",
      title: "Privacy, Security, and Governance",
      challenge: "Hospitals need to collaborate while protecting patient records and addressing differences in model performance.",
      approach: "I suggested standardizing medical codes, controlling access, and using shared-model training without transferring raw patient records. After learning about federated learning, I supported additional privacy and governance safeguards and investigating performance differences between hospitals.",
      learned: "Federated learning alone does not guarantee privacy. A shared model also requires validation across hospitals and clear accountability.",
    },
  ],
};
