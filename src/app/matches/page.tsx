"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Building2, Clock, ChevronRight } from "lucide-react";
import jobsData from "@/data/jobs.json";
import { generateMatch, MatchResult } from "@/lib/matcher";

interface ScoredJob {
  id: string;
  title: string;
  company: string;
  location: string;
  postedDaysAgo: number;
  description: string;
  matchScore: number;
}

export default function MatchesPage() {
  const [jobs, setJobs] = useState<ScoredJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      const resumeText = localStorage.getItem("hirenudge_current_resume") || "";

      try {
        const promises = jobsData.map(async (job) => {
          const match = await generateMatch(resumeText, job.description);
          return {
            ...job,
            matchScore: match.score,
          };
        });

        const scoredJobs = await Promise.all(promises);
        scoredJobs.sort((a, b) => b.matchScore - a.matchScore);
        
        setJobs(scoredJobs);
      } catch (error) {
        console.error("Error scoring jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-50 text-green-700 border-green-200";
    if (score >= 60) return "bg-yellow-50 text-yellow-700 border-yellow-200";
    return "bg-slate-50 text-slate-600 border-slate-200";
  };

  if (loading) {
    return (
      <div className="max-w-4xl animate-in fade-in duration-500">
        <div className="mb-8">
          <div className="h-8 bg-slate-200 rounded-md w-48 mb-3 animate-pulse"></div>
          <div className="h-4 bg-slate-200 rounded-md w-72 animate-pulse"></div>
        </div>
        
        <div className="mb-6 h-14 bg-slate-100 rounded-lg animate-pulse"></div>
        
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
              <div className="flex justify-between items-center opacity-40">
                <div className="space-y-3 w-full">
                  <div className="h-5 bg-slate-200 rounded-md w-1/3"></div>
                  <div className="flex gap-4">
                    <div className="h-4 bg-slate-200 rounded-md w-24"></div>
                    <div className="h-4 bg-slate-200 rounded-md w-24"></div>
                    <div className="h-4 bg-slate-200 rounded-md w-24"></div>
                  </div>
                </div>
                <div className="w-12 h-10 bg-slate-200 rounded-lg ml-8"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Job Matches</h1>
        <p className="text-slate-500 text-sm">We've found {jobs.length} opportunities that align with your profile.</p>
      </div>

      <div className="mb-6 bg-slate-100 border border-slate-200 rounded-lg p-4 flex gap-4 text-sm text-slate-700 animate-in fade-in zoom-in duration-500 delay-150 fill-mode-both">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-green-400"></div><span className="font-medium text-slate-600">Strong Match (80+)</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-yellow-400"></div><span className="font-medium text-slate-600">Good Match (60-79)</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-slate-300"></div><span className="font-medium text-slate-600">Low Match (&lt;60)</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {jobs.map((job, index) => (
          <div 
            key={job.id} 
            className="animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
            style={{ animationDelay: `${index * 75}ms` }}
          >
            <Link href={`/matches/${job.id}`} className="block group">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="flex justify-between items-center">
                  <div className="space-y-1.5">
                    <h2 className="text-lg font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                      {job.title}
                    </h2>
                    
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Building2 size={14} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-slate-400" />
                        {job.postedDaysAgo} {job.postedDaysAgo === 1 ? 'day' : 'days'} ago
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-lg border shadow-sm transition-transform duration-300 group-hover:scale-110 ${getScoreColor(job.matchScore)}`}>
                      <span className="text-lg font-semibold leading-none">{job.matchScore}</span>
                    </div>
                    <div className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
