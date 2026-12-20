"use client";

import { useEffect, useState } from "react";
import { getCanSubmit, getCurrentUser } from "../api";
import type { UserProfileResponse } from "../types";
import DashboardView from "./DashboardView";

function DashboardSkeleton() {
  return (
    <div className="w-full min-w-0 animate-pulse space-y-12" aria-busy="true">
      {[0, 1].map((section) => (
        <div key={section}>
          <div className="h-2.5 w-32 bg-[#e4e1d6]" />
          <div className="mt-5 border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-8">
            <div className="border-b border-[#dedbd2] pb-6">
              <div className="h-2.5 w-20 bg-[#e4e1d6]" />
              <div className="mt-3 h-6 w-48 bg-[#e4e1d6]" />
              <div className="mt-3 h-2.5 w-64 bg-[#e4e1d6]" />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index}>
                  <div className="h-2 w-16 bg-[#e4e1d6]" />
                  <div className="mt-2 h-3 w-28 bg-[#e4e1d6]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <span className="sr-only">در حال دریافت اطلاعات پنل کاربری...</span>
    </div>
  );
}

export default function DashboardData() {
  const [user, setUser] = useState<UserProfileResponse | null>(null);
  const [canSubmit, setCanSubmit] = useState<boolean | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    (async () => {
      const [profileResult, canSubmitResult] = await Promise.allSettled([
        getCurrentUser(),
        getCanSubmit(),
      ]);

      if (!isActive) return;

      if (profileResult.status === "rejected") {
        const reason = profileResult.reason;
        setError(
          reason instanceof Error
            ? reason.message
            : "خطایی در دریافت اطلاعات کاربری رخ داد. لطفاً دوباره تلاش کنید.",
        );
        setIsLoading(false);
        return;
      }

      setUser(profileResult.value);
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
    setUser(null);
    setCanSubmit(undefined);
    setError(null);
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error || !user) {
    return (
      <div
        role="alert"
        className="border border-[#bd5736] bg-[#bd5736]/10 px-4 py-5 sm:px-6"
      >
        <p className="text-xs leading-6 text-[#bd5736]">
          {error ?? "خطایی در دریافت اطلاعات کاربری رخ داد."}
        </p>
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

  return <DashboardView user={user} canSubmit={canSubmit} />;
}
