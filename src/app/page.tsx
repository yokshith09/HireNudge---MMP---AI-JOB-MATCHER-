"use client";

import { useState, useEffect } from "react";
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

  // Load saved resume on mount to avoid hydration mismatch
  useEffect(() => {
    const saved = localStorage.getItem("hirenudge_current_resume");
    if (saved) {
      setResumeText(saved);
    }
  }, []);

  const handleFindMatches = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      localStorage.setItem("hirenudge_current_resume", resumeText);
      router.push("/matches");
    }, 1000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Resume Input</h1>
        <p className="text-slate-500 text-sm">Paste your resume to find tailored opportunities.</p>
      </div>

      <div className="mb-6 bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-sm text-blue-800 animate-in fade-in zoom-in duration-500 delay-150 fill-mode-both">
        <Sparkles className="shrink-0 text-blue-500 mt-0.5" size={18} />
        <div>
          <p className="font-medium mb-1">How it works</p>
          <p className="text-blue-700/80">Our AI analyzes your skills and experience to match you with the best open roles. The more detail you provide, the more accurate your matches will be.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[600px] overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="px-5 py-3 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-medium text-slate-700">Resume Content</h2>
            <div className="flex gap-3">
              <button 
                onClick={() => setResumeText("")} 
                className="text-xs font-medium text-slate-500 hover:text-red-600 transition-colors"
              >
                Clear
              </button>
              <button 
                onClick={() => setResumeText(defaultResumeText)} 
                className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
              >
                Load Demo
              </button>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {resumeText.length} characters
          </span>
        </div>
        
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          className="flex-1 w-full p-6 resize-none focus:outline-none focus:ring-1 focus:ring-slate-300 text-slate-700 text-sm leading-relaxed"
          placeholder="Paste your resume text here..."
        />
        
        <div className="p-4 border-t border-slate-200 bg-slate-50/50 flex justify-end">
          <button
            onClick={handleFindMatches}
            disabled={isAnalyzing || resumeText.length === 0}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 shadow-sm ${
              isAnalyzing || resumeText.length === 0
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-slate-900 hover:bg-slate-800 text-white hover:shadow-md hover:-translate-y-0.5"
            }`}
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing
              </>
            ) : (
              <>
                <Sparkles size={16} className={`${resumeText.length > 0 ? "animate-pulse text-blue-300" : ""}`} />
                Find Matches
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
