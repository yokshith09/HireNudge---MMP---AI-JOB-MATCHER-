export interface MatchResult {
  score: number;
  strengths: string[];
  gaps: string[];
  coverLetter: string;
}

export function generateMatch(resumeText: string, jobDescription: string): MatchResult {
  // This is a placeholder function returning mock data.
  // A real implementation would call an AI backend here.

  // Generate a random score between 50 and 98 based on a hash of the strings
  // Just to keep it deterministic but seemingly random
  const hash = (resumeText.length + jobDescription.length) % 100;
  let score = 50 + (hash % 49);

  let strengths = [
    "Strong match for frontend technologies (React, Tailwind)",
    "Years of experience aligns with requirements",
    "Evidence of building scalable web apps"
  ];

  let gaps = [
    "Missing explicit mention of testing frameworks (Jest/Cypress)",
    "Could highlight performance optimization more clearly"
  ];

  if (score > 85) {
    gaps = ["No major gaps identified. Excellent fit!"];
  } else if (score < 65) {
    strengths = ["Familiarity with web development basics"];
    gaps = [
      "Missing key technical requirements",
      "Experience level might be below expectations",
      "Needs more focus on product architecture"
    ];
  }

  const coverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in this position. With a solid foundation in web development and a passion for creating intuitive user experiences, I believe my skills align well with the goals of your team.

My background includes building responsive, high-performance web applications, and I thrive in collaborative environments where design and engineering intersect. I am particularly drawn to this role because of your company's innovative approach and commitment to quality.

I would welcome the opportunity to discuss how my experience and technical skills can contribute to your continued success. Thank you for considering my application.

Sincerely,
[Your Name]`;

  return {
    score,
    strengths,
    gaps,
    coverLetter
  };
}
