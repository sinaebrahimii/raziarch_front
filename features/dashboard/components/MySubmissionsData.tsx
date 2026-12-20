"use client";

import { useEffect, useState } from "react";
import { getCanSubmit, getMySubmissions } from "../api";
import type { UserSubmissionResponse } from "../types";
import MySubmissionsView from "./MySubmissionsView";

function MySubmissionsSkeleton() {
  return (
    <div className="w-full min-w-0 animate-pulse space-y-6" aria-busy="true">
      <div className="border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] pb-5">
          <div>
            <div className="h-2.5 w-16 bg-[#e4e1d6]" />
            <div className="mt-3 h-6 w-20 bg-[#e4e1d6]" />
          </div>
          <div className="h-2.5 w-40 bg-[#e4e1d6]" />
        </div>
        <div className="mt-5 space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="h-2.5 w-1/2 bg-[#e4e1d6]" />
              <div className="h-6 w-24 bg-[#e4e1d6]" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">در حال دریافت آثار ارسالی...</span>
    </div>
  );
}

export default function MySubmissionsData() {
  const [submissions, setSubmissions] = useState<UserSubmissionResponse[]>([]);
  const [canSubmit, setCanSubmit] = useState<boolean | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    (async () => {
      const [submissionsResult, canSubmitResult] = await Promise.allSettled([
        getMySubmissions(),
        getCanSubmit(),
      ]);

      if (!isActive) return;

      if (submissionsResult.status === "rejected") {
        const reason = submissionsResult.reason;
        setError(
          reason instanceof Error
            ? reason.message
            : "خطایی در دریافت آثار ارسالی رخ داد. لطفاً دوباره تلاش کنید.",
        );
        setIsLoading(false);
        return;
      }

      setSubmissions(submissionsResult.value);
      setCanSubmit(
        canSubmitResult.status === "fulfilled"
          ? canSubmitResult.value.canSubmit
          : undefined,
      );
      setIsLoading(false);
    })();

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  function handleRetry() {
    setSubmissions([]);
    setCanSubmit(undefined);
    setError(null);
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }

  if (isLoading) {
    return <MySubmissionsSkeleton />;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="border border-[#bd5736] bg-[#bd5736]/10 px-4 py-5 sm:px-6"
      >
        <p className="text-xs leading-6 text-[#bd5736]">{error}</p>
        <button
          type="button"
          onClick={handleRetry}
          className="mt-4 border border-[#bd5736] px-5 py-2.5 text-[11px] text-[#bd5736] transition-colors hover:bg-[#bd5736] hover:text-white"
        >
          تلاش دوباره
        </button>
      </div>
    );
  }

  return <MySubmissionsView submissions={submissions} canSubmit={canSubmit} />;
}
