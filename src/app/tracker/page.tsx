"use client";

import { useTracker, TrackerStatus } from "@/context/TrackerContext";
import { Briefcase, Calendar, Trash2 } from "lucide-react";

export default function TrackerPage() {
  const { trackedJobs, updateJobStatus, removeJob } = useTracker();

  const statusOptions: TrackerStatus[] = ["Saved", "Applied", "Interviewing", "Rejected", "Offer"];

  const getStatusColor = (status: TrackerStatus) => {
    switch (status) {
      case "Saved": return "bg-slate-100 text-slate-700 border-slate-200";
      case "Applied": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Interviewing": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Rejected": return "bg-slate-100 text-slate-500 border-slate-200";
      case "Offer": return "bg-green-50 text-green-700 border-green-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Job Tracker</h1>
        <p className="text-slate-500 text-sm">Manage your active job applications and keep track of your progress.</p>
      </div>

      {trackedJobs.length > 0 && (
        <div className="mb-6 grid grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 fill-mode-both">
          {["Saved", "Applied", "Interviewing", "Offer"].map((statusOption) => (
            <div key={statusOption} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center items-center">
              <span className="text-2xl font-semibold text-slate-900">
                {trackedJobs.filter(j => j.status === statusOption).length}
              </span>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">{statusOption}</span>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {trackedJobs.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
              <Briefcase size={20} className="text-slate-400" />
            </div>
            <h3 className="text-base font-medium text-slate-900 mb-1">No tracked applications yet</h3>
            <p className="text-slate-500 text-sm mb-6">Find matches and add them to your tracker to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-200">
                  <th className="px-5 py-3 font-medium text-xs text-slate-500 uppercase tracking-wider">Role & Company</th>
                  <th className="px-5 py-3 font-medium text-xs text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 font-medium text-xs text-slate-500 uppercase tracking-wider">Date Added</th>
                  <th className="px-5 py-3 font-medium text-xs text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trackedJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-sm text-slate-900">{job.title}</span>
                        <span className="text-xs text-slate-500 mt-0.5">{job.company}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={job.status}
                        onChange={(e) => updateJobStatus(job.id, e.target.value as TrackerStatus)}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-md border cursor-pointer focus:outline-none focus:ring-1 focus:ring-slate-300 appearance-none ${getStatusColor(job.status)}`}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-white text-slate-900">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar size={14} className="text-slate-400" />
                        {new Date(job.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => removeJob(job.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Remove from tracker"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
