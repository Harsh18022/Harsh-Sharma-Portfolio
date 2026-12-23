/**
 * What the Resume and Research sections say.
 * The PDFs live in public/documents. To update one, replace the file and keep its name.
 */

export const resumes = {
  developer: "harsh-sharma-web-developer-resume.pdf",
  designer: "harsh-sharma-graphic-designer-resume.pdf",
};

export type Milestone = {
  when: string;
  title: string;
  where: string;
  about?: string;
  /** Optional. A PDF that backs it up. */
  proof?: { label: string; file: string };
};

/** Newest first. */
export const milestones: Milestone[] = [
  {
    when: "March to May 2026",
    title: "LLM post-training intern",
    where: "Ethara AI",
    about:
      "I checked 20 to 50 AI answers a day for facts, logic and safety, and wrote down why each one passed or failed. That feedback was used to train language models.",
    proof: { label: "See the completion letter", file: "ethara-ai-internship-letter.pdf" },
  },
  {
    when: "2024 to 2026",
    title: "Master of Computer Applications",
    where: "Galgotias University",
    about: "CGPA 8.3 out of 10.",
  },
  {
    when: "2025",
    title: "Full stack web development",
    where: "Delta course, Apna College",
    proof: { label: "See the certificate", file: "full-stack-certificate.pdf" },
  },
];

export const paper = {
  title: "Predictive Analysis of Youth Suicide Risk Using Data Driven Approaches",
  about: [
    "Which groups of young people face the highest suicide rates? To find out, my co-authors and I trained machine learning models on 27,860 rows of public records, covering 101 countries and every state of India.",
    "XGBoost did best, at 98.2% accuracy on data held back for testing. Without the national suicide rate as an input it drops to 84.6%, and the paper reports both. The results describe groups, not individual people.",
  ],
  facts: [
    { label: "Presented at", text: "ICSTESD 2026, an IEEE international conference" },
    { label: "Written with", text: "Sanil Mishra, Naina Sharma and Bhoopendra Dwivedy" },
    { label: "Models", text: "XGBoost, Random Forest, Logistic Regression and Bayesian methods" },
  ],
  file: "youth-suicide-risk-paper.pdf",
};
