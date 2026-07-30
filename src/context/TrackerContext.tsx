"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type TrackerStatus = "Saved" | "Applied" | "Interviewing" | "Rejected" | "Offer";

export interface TrackedJob {
  id: string;
  jobId: string;
  title: string;
  company: string;
  status: TrackerStatus;
  dateAdded: string;
}

interface TrackerContextType {
  trackedJobs: TrackedJob[];
  addJob: (job: Omit<TrackedJob, "id" | "dateAdded">) => void;
  updateJobStatus: (id: string, status: TrackerStatus) => void;
  removeJob: (id: string) => void;
}

const TrackerContext = createContext<TrackerContextType | undefined>(undefined);

export const TrackerProvider = ({ children }: { children: React.ReactNode }) => {
  const [trackedJobs, setTrackedJobs] = useState<TrackedJob[]>([]);

  // Load from local storage on initial render
  useEffect(() => {
    const saved = localStorage.getItem("hirenudge_tracker");
    if (saved) {
      try {
        setTrackedJobs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tracker data");
      }
    }
  }, []);

  // Save to local storage whenever jobs change
  useEffect(() => {
    localStorage.setItem("hirenudge_tracker", JSON.stringify(trackedJobs));
  }, [trackedJobs]);

  const addJob = (job: Omit<TrackedJob, "id" | "dateAdded">) => {
    setTrackedJobs((prev) => {
      const exists = prev.find((j) => j.jobId === job.jobId);
      if (exists) return prev; // Already tracked
      return [
        ...prev,
        {
          ...job,
          id: Math.random().toString(36).substr(2, 9),
          dateAdded: new Date().toISOString(),
        },
      ];
    });
  };

  const updateJobStatus = (id: string, status: TrackerStatus) => {
    setTrackedJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, status } : job))
    );
  };

  const removeJob = (id: string) => {
    setTrackedJobs((prev) => prev.filter((job) => job.id !== id));
  };

  return (
    <TrackerContext.Provider value={{ trackedJobs, addJob, updateJobStatus, removeJob }}>
      {children}
    </TrackerContext.Provider>
  );
};

export const useTracker = () => {
  const context = useContext(TrackerContext);
  if (!context) {
    throw new Error("useTracker must be used within a TrackerProvider");
  }
  return context;
};
