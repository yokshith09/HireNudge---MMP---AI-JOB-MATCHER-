"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import resumeSample from "@/data/resume-sample.json";

export default function ResumeInputPage() {
  const router = useRouter();

  // Format the JSON data into a readable text format for the textarea
  const defaultResumeText = `${resumeSample.name}

Summary:
${resumeSample.summary}

Skills:
${resumeSample.skills.join(", ")}

Experience:
${resumeSample.experience.map(exp => `${exp.title} at ${exp.company} (${exp.years})
${exp.bullets.map(b => `- ${b}`).join('\n')}`).join('\n\n')}
`;

  const [resumeText, setResumeText] = useState(defaultResumeText);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFindMatches = () => {
    setIsAnalyzing(true);
    // Simulate a brief delay for UX (like AI is thinking)
    setTimeout(() => {
      // We could store the resume in context, but for this demo, 
      // we'll just redirect since we pass it to the matcher utility later anyway,
      // or we can store it in localStorage if needed.
      localStorage.setItem("hirenudge_current_resume", resumeText);
      router.push("/matches");
    }, 1000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Welcome back, Jane 👋</h1>
        <p className="text-gray-500">Let's find the perfect role for your skills. Paste your latest resume below.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1 flex flex-col h-[600px]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
          <h2 className="font-semibold text-gray-700">Resume Content</h2>
          <span className="text-xs font-medium px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-full">
            {resumeText.length} characters
          </span>
        </div>
        
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          className="flex-1 w-full p-6 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-gray-700 leading-relaxed rounded-b-2xl"
          placeholder="Paste your resume text here..."
        />
        
        <div className="p-4 border-t border-gray-100 bg-white rounded-b-2xl flex justify-end">
          <button
            onClick={handleFindMatches}
            disabled={isAnalyzing || resumeText.length === 0}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-sm shadow-indigo-200 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-95"
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Find Matches
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
