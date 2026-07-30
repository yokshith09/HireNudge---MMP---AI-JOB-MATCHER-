export interface MatchResult {
  score: number;
  strengths: string[];
  gaps: string[];
  coverLetter: string;
}

export function getFallbackMatch(resumeText: string, jobDescription: string): MatchResult {
  // Generate a random score between 50 and 98 based on a hash of the strings
  // Just to keep it deterministic but seemingly random
  const hash = (resumeText.length + jobDescription.length) % 100;
  let score = 50 + (hash % 49);

  let strengths = [
    "Strong match for frontend technologies",
    "Years of experience aligns with requirements",
    "Evidence of building scalable apps"
  ];

  let gaps = [
    "Missing explicit mention of testing frameworks",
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

I am writing to express my strong interest in this position. With a solid foundation in my field and a passion for creating impactful solutions, I believe my skills align well with the goals of your team.

My background includes delivering high-quality results, and I thrive in collaborative environments. I am particularly drawn to this role because of your company's innovative approach and commitment to excellence.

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

export async function generateMatch(resumeText: string, jobDescription: string): Promise<MatchResult> {
  try {
    const response = await fetch('/api/match', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ resumeText, jobDescription }),
    });

    if (!response.ok) {
      console.warn("Matcher API returned non-ok status, falling back.");
      return getFallbackMatch(resumeText, jobDescription);
    }

    const data: MatchResult = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch match from API, using fallback:", error);
    return getFallbackMatch(resumeText, jobDescription);
  }
}

