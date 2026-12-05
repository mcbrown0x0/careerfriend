"use client";

import * as React from "react";
import type { Application, Job } from "@/types/job";
import { getSeedJobs } from "@/data/jobs";
import { demoProfile } from "@/data/people";

/**
 * Client state for the mockup, persisted to localStorage. This is the one
 * place to swap for server state (React Query, SWR, server actions) when a
 * backend exists. Nothing here leaves the browser.
 */

const KEYS = {
  saved: "cf.savedJobs",
  hidden: "cf.hiddenJobs",
  applications: "cf.applications",
  externalVisits: "cf.externalVisits",
  posted: "cf.postedJobs",
  paused: "cf.pausedJobs",
  signedIn: "cf.signedIn",
  reports: "cf.reports",
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable (private mode); the app still works in memory */
  }
}

interface JobsContextValue {
  /** False until localStorage has been read on the client. */
  hydrated: boolean;
  /** Jobs visible to seekers. */
  jobs: Job[];
  /** All jobs including paused ones. */
  allJobs: Job[];
  getJob: (id: string) => Job | undefined;

  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => boolean;
  removeSaved: (id: string) => void;

  hiddenIds: string[];
  hideJob: (id: string) => void;
  unhideAll: () => void;

  applications: Application[];
  hasApplied: (jobId: string) => boolean;
  submitApplication: (a: Omit<Application, "id" | "submittedAt">) => Application;

  /** Jobs whose external apply link was opened. Never counts as an application. */
  externalVisits: string[];
  recordExternalVisit: (jobId: string) => void;

  postedJobs: Job[];
  publishJob: (job: Job) => void;
  pausedIds: string[];
  togglePaused: (id: string) => void;
  removePostedJob: (id: string) => void;

  reportedIds: string[];
  reportJob: (id: string) => void;

  signedIn: boolean;
  setSignedIn: (v: boolean) => void;
  profile: typeof demoProfile;
}

const JobsContext = React.createContext<JobsContextValue | null>(null);

export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = React.useState(false);
  const [savedIds, setSavedIds] = React.useState<string[]>([]);
  const [hiddenIds, setHiddenIds] = React.useState<string[]>([]);
  const [applications, setApplications] = React.useState<Application[]>([]);
  const [externalVisits, setExternalVisits] = React.useState<string[]>([]);
  const [postedJobs, setPostedJobs] = React.useState<Job[]>([]);
  const [pausedIds, setPausedIds] = React.useState<string[]>([]);
  const [reportedIds, setReportedIds] = React.useState<string[]>([]);
  const [signedIn, setSignedInState] = React.useState(true);

  React.useEffect(() => {
    setSavedIds(read(KEYS.saved, []));
    setHiddenIds(read(KEYS.hidden, []));
    setApplications(read(KEYS.applications, []));
    setExternalVisits(read(KEYS.externalVisits, []));
    setPostedJobs(read(KEYS.posted, []));
    setPausedIds(read(KEYS.paused, []));
    setReportedIds(read(KEYS.reports, []));
    setSignedInState(read(KEYS.signedIn, true));
    setHydrated(true);
  }, []);

  // Keep tabs in sync.
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEYS.saved) setSavedIds(read(KEYS.saved, []));
      if (e.key === KEYS.posted) setPostedJobs(read(KEYS.posted, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const seed = React.useMemo(() => getSeedJobs(), []);
  /** Everything, including paused jobs. Used by the employer screens. */
  const allJobs = React.useMemo(() => [...postedJobs, ...seed], [postedJobs, seed]);
  /** Jobs visible to job seekers (paused jobs are hidden). */
  const jobs = React.useMemo(() => allJobs.filter((j) => !pausedIds.includes(j.id)), [allJobs, pausedIds]);

  const getJob = React.useCallback((id: string) => allJobs.find((j) => j.id === id), [allJobs]);

  const toggleSaved = React.useCallback(
    (id: string) => {
      const next = savedIds.includes(id) ? savedIds.filter((s) => s !== id) : [id, ...savedIds];
      setSavedIds(next);
      write(KEYS.saved, next);
      return next.includes(id);
    },
    [savedIds],
  );

  const removeSaved = React.useCallback(
    (id: string) => {
      const next = savedIds.filter((s) => s !== id);
      setSavedIds(next);
      write(KEYS.saved, next);
    },
    [savedIds],
  );

  const hideJob = React.useCallback(
    (id: string) => {
      const next = hiddenIds.includes(id) ? hiddenIds : [...hiddenIds, id];
      setHiddenIds(next);
      write(KEYS.hidden, next);
    },
    [hiddenIds],
  );

  const unhideAll = React.useCallback(() => {
    setHiddenIds([]);
    write(KEYS.hidden, []);
  }, []);

  const submitApplication = React.useCallback<JobsContextValue["submitApplication"]>(
    (a) => {
      const application: Application = {
        ...a,
        id: `app-${Date.now().toString(36)}`,
        submittedAt: new Date().toISOString(),
      };
      const next = [application, ...applications];
      setApplications(next);
      write(KEYS.applications, next);
      return application;
    },
    [applications],
  );

  const recordExternalVisit = React.useCallback(
    (jobId: string) => {
      if (externalVisits.includes(jobId)) return;
      const next = [...externalVisits, jobId];
      setExternalVisits(next);
      write(KEYS.externalVisits, next);
    },
    [externalVisits],
  );

  const publishJob = React.useCallback(
    (job: Job) => {
      const next = [job, ...postedJobs];
      setPostedJobs(next);
      write(KEYS.posted, next);
    },
    [postedJobs],
  );

  const togglePaused = React.useCallback(
    (id: string) => {
      const next = pausedIds.includes(id) ? pausedIds.filter((p) => p !== id) : [...pausedIds, id];
      setPausedIds(next);
      write(KEYS.paused, next);
    },
    [pausedIds],
  );

  const removePostedJob = React.useCallback(
    (id: string) => {
      const next = postedJobs.filter((j) => j.id !== id);
      setPostedJobs(next);
      write(KEYS.posted, next);
    },
    [postedJobs],
  );

  const reportJob = React.useCallback(
    (id: string) => {
      const next = reportedIds.includes(id) ? reportedIds : [...reportedIds, id];
      setReportedIds(next);
      write(KEYS.reports, next);
    },
    [reportedIds],
  );

  const setSignedIn = React.useCallback((v: boolean) => {
    setSignedInState(v);
    write(KEYS.signedIn, v);
  }, []);

  const value = React.useMemo<JobsContextValue>(
    () => ({
      hydrated,
      jobs,
      allJobs,
      getJob,
      savedIds,
      isSaved: (id) => savedIds.includes(id),
      toggleSaved,
      removeSaved,
      hiddenIds,
      hideJob,
      unhideAll,
      applications,
      hasApplied: (jobId) => applications.some((a) => a.jobId === jobId),
      submitApplication,
      externalVisits,
      recordExternalVisit,
      postedJobs,
      publishJob,
      pausedIds,
      togglePaused,
      removePostedJob,
      reportedIds,
      reportJob,
      signedIn,
      setSignedIn,
      profile: demoProfile,
    }),
    [
      hydrated, jobs, allJobs, getJob, savedIds, toggleSaved, removeSaved, hiddenIds, hideJob, unhideAll,
      applications, submitApplication, externalVisits, recordExternalVisit, postedJobs, publishJob,
      pausedIds, togglePaused, removePostedJob, reportedIds, reportJob, signedIn, setSignedIn,
    ],
  );

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs() {
  const ctx = React.useContext(JobsContext);
  if (!ctx) throw new Error("useJobs must be used inside <JobsProvider>");
  return ctx;
}
