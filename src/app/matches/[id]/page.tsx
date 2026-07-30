"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle, BookmarkPlus, MapPin, Building2, Clock } from "lucide-react";
import jobsData from "@/data/jobs.json";
import { generateMatch, MatchResult } from "@/lib/matcher";
import { useTracker } from "@/context/TrackerContext";

export default function MatchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addJob, trackedJobs } = useTracker();
  
  const [job, setJob] = useState<typeof jobsData[0] | null>(null);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);

  const id = params?.id as string;
  const isTracked = trackedJobs.some(j => j.jobId === id);

  useEffect(() => {
    if (!id) return;
    
    const foundJob = jobsData.find((j) => j.id === id);
    if (!foundJob) {
      router.push("/matches");
      return;
    }

    setJob(foundJob);

    const resumeText = localStorage.getItem("hirenudge_current_resume") || "";
    
    const fetchMatchDetail = async () => {
      try {
        const result = await generateMatch(resumeText, foundJob.description);
        setMatchResult(result);
        setCoverLetter(result.coverLetter);
      } catch (error) {
        console.error("Error generating match detail:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatchDetail();
  }, [id, router]);

  const handleAddToTracker = () => {
    if (!job) return;
    addJob({
      jobId: job.id,
      title: job.title,
      company: job.company,
      status: "Saved"
    });
    router.push("/tracker");
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-50 text-green-700 border-green-200";
    if (score >= 60) return "bg-yellow-50 text-yellow-700 border-yellow-200";
    return "bg-slate-50 text-slate-600 border-slate-200";
  };

  if (!job) {
    return null;
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <Link href="/matches" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft size={16} />
        Back to Matches
      </Link>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <h1 className="text-2xl font-semibold text-slate-900 mb-4">{job.title}</h1>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 mb-8 pb-6 border-b border-slate-100">
              <span className="flex items-center gap-2 font-medium text-slate-700">
                <Building2 size={16} className="text-slate-400" />
                {job.company}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-slate-400" />
                {job.location}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} className="text-slate-400" />
                Posted {job.postedDaysAgo} {job.postedDaysAgo === 1 ? 'day' : 'days'} ago
              </span>
            </div>

            <div className="prose prose-slate max-w-none">
              <h3 className="text-base font-medium text-slate-900 mb-3">About the Role</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{job.description}</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-medium text-slate-900">Cover Letter Draft</h3>
            </div>
            
            {loading ? (
              <div className="h-80 p-5 bg-white border border-slate-100 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-slate-50/50 to-transparent"></div>
                <div className="space-y-4 opacity-50">
                  <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse"></div>
                  <div className="space-y-2 mt-6">
                    <div className="h-3 bg-slate-200 rounded w-full animate-pulse delay-75"></div>
                    <div className="h-3 bg-slate-200 rounded w-full animate-pulse delay-100"></div>
                    <div className="h-3 bg-slate-200 rounded w-5/6 animate-pulse delay-150"></div>
                  </div>
                  <div className="space-y-2 mt-6">
                    <div className="h-3 bg-slate-200 rounded w-full animate-pulse delay-200"></div>
                    <div className="h-3 bg-slate-200 rounded w-11/12 animate-pulse delay-300"></div>
                  </div>
                </div>
              </div>
            ) : (
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="w-full h-80 p-5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-300 text-slate-700 text-sm leading-relaxed resize-none shadow-sm"
              />
            )}
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-6">
            
            {loading ? (
              <div className="animate-pulse space-y-6">
                <div className="h-20 bg-slate-100 rounded-lg"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                  <div className="h-12 bg-slate-50 rounded"></div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100 animate-in fade-in slide-in-from-right-4 duration-500 delay-100 fill-mode-both">
                  <h3 className="font-medium text-slate-700 text-sm">Match Score</h3>
                  <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg border ${getScoreColor(matchResult?.score || 0)}`}>
                    <span className="text-xl font-semibold">{matchResult?.score}</span>
                  </div>
                </div>

                <div className="space-y-5 mb-8 animate-in fade-in slide-in-from-right-4 duration-500 delay-200 fill-mode-both">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-medium text-green-700 mb-2 uppercase tracking-wider">
                      <CheckCircle2 size={14} /> Strengths
                    </h4>
                    <ul className="space-y-2">
                      {matchResult?.strengths.map((str, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2 leading-snug">
                          <span className="text-green-500 mt-0.5">•</span> {str}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
                      <AlertCircle size={14} /> Areas to Improve
                    </h4>
                    <ul className="space-y-2">
                      {matchResult?.gaps.map((gap, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2 leading-snug">
                          <span className="text-slate-400 mt-0.5">•</span> {gap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={handleAddToTracker}
                  disabled={isTracked}
                  className={`w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 shadow-sm animate-in fade-in zoom-in duration-500 delay-300 fill-mode-both ${
                    isTracked 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                      : "bg-slate-900 hover:bg-slate-800 text-white hover:shadow-md hover:-translate-y-0.5"
                  }`}
                >
                  {isTracked ? "Tracked" : (
                    <>
                      <BookmarkPlus size={16} />
                      Add to Tracker
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
