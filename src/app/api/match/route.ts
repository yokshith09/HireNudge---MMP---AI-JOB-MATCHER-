import { NextResponse } from 'next/server';
import { getFallbackMatch } from '@/lib/matcher';

export async function POST(request: Request) {
  try {
    const { resumeText, jobDescription } = await request.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json({ error: "Missing resume or job description" }, { status: 400 });
    }

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      console.warn("No GROQ_API_KEY found, falling back to mock data.");
      return NextResponse.json(getFallbackMatch(resumeText, jobDescription));
    }

    const systemPrompt = `You are an expert technical recruiter and resume analyzer.
Your task is to analyze a candidate's resume against a job description.
You MUST output your response strictly as a JSON object matching this exact schema:
{
  "score": <number between 0 and 100 based on fit>,
  "strengths": [<3 specific strings highlighting alignment>],
  "gaps": [<2-3 specific strings highlighting missing skills or experience>],
  "coverLetter": "<A tailored 150-200 word cover letter referencing specific resume details and the job>"
}`;

    const userPrompt = `Resume:\n${resumeText}\n\nJob Description:\n${jobDescription}\n\nPlease analyze and return the JSON object.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.2
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API error:", errorText);
      return NextResponse.json(getFallbackMatch(resumeText, jobDescription));
    }

    const data = await response.json();
    const resultString = data.choices[0].message.content;

    try {
      const result = JSON.parse(resultString);
      
      // Ensure the parsed JSON matches our expected shape, otherwise fallback
      if (
        typeof result.score === 'number' && 
        Array.isArray(result.strengths) && 
        Array.isArray(result.gaps) && 
        typeof result.coverLetter === 'string'
      ) {
        return NextResponse.json(result);
      } else {
        console.warn("Groq API returned JSON that doesn't match schema:", result);
        return NextResponse.json(getFallbackMatch(resumeText, jobDescription));
      }
    } catch (parseError) {
      console.error("Error parsing Groq JSON response:", parseError);
      return NextResponse.json(getFallbackMatch(resumeText, jobDescription));
    }

  } catch (error) {
    console.error("Unexpected error in /api/match:", error);
    // Fallback to mock data on any unexpected error to keep the demo running smoothly
    // We use a dummy fallback here since we don't have access to the request body if json() failed,
    // but the getFallbackMatch uses hash functions so it's safe.
    return NextResponse.json(getFallbackMatch("Error", "Error"));
  }
}
