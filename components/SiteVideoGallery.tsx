"use client";

import { useState, useRef, useEffect } from "react";

interface SiteVideo {
  id: string;
  number: string;
  src: string;
  caption: string;
}

const siteVideos: SiteVideo[] = [
  {
    id: "01",
    number: "۰۱",
    src: "/01.mp4",
    caption: "نمای جنوبی و غربی از ابتدای خیابان اربابی",
  },
  {
    id: "02",
    number: "۰۲",
    src: "/02.mp4",
    caption: "نمای شرق و کاربری های داخل کوچه",
  },
  {
    id: "03",
    number: "۰۳",
    src: "/03.mp4",
    caption: "نمای جنوبی و کاربری های داخل کوچه",
  },
  {
    id: "04",
    number: "۰۴",
    src: "/04.mp4",
    caption: "دید از طبقه اول و رمپ پارکینگ",
  },
  {
    id: "05",
    number: "۰۵",
    src: "/05.mp4",
    caption: "نمای شمالی و غربی و معبر خیابان اربابی",
  },
  {
    id: "06",
    number: "۰۶",
    src: "/06.mp4",
    caption: "نمای جنوبی و غربی از چهارراه وکیل آقا",
  },
  {
    id: "07",
    number: "۰۷",
    src: "/07.mp4",
    caption: "نمای غربی ( اصلی ) از داخل کارگاه",
  },
];

export default function SiteVideoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldAutoPlay, setShouldAutoPlay] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideo = siteVideos[activeIndex];

  const selectVideo = (index: number) => {
    if (index === activeIndex) return;
    setShouldAutoPlay(true);
    setIsLoading(true);
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const prevIndex =
      activeIndex === 0 ? siteVideos.length - 1 : activeIndex - 1;
    selectVideo(prevIndex);
  };

  const handleNext = () => {
    const nextIndex =
      activeIndex === siteVideos.length - 1 ? 0 : activeIndex + 1;
    selectVideo(nextIndex);
  };

  useEffect(() => {
    if (shouldAutoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Ignore autoplay restrictions if the browser blocks playback
      });
    }
  }, [activeIndex, shouldAutoPlay]);

  return (
    <section
      id="site-videos"
      className="w-full border-b border-[#c9c6bb] px-5 py-12 sm:px-6 md:px-9 md:py-16"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
            مستندات تصویری سایت پروژه
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
            ویدیوهای
            <span className="text-[#0D5262]"> موقعیت و زوایای دید</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#66645d]">
            برای شناخت دقیق‌تر بستر طرح، معابر پیرامون و زوایای دید اصلی
            ساختمان، ویدیوهای برداشت‌شده از سایت پروژه را مشاهده کنید.
          </p>
        </div>

        {/* Counter & Quick Controls */}
        <div className="flex items-center gap-3 self-start md:self-end">
          <span className="ml-2 text-xs text-[#77756e]">
            ویدیوی{" "}
            <strong className="font-semibold text-[#191916]">
              {activeVideo.number}
            </strong>{" "}
            از ۰۷
          </span>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="ویدیوی قبلی"
            className="flex h-10 w-10 items-center justify-center border border-[#c9c6bb] text-[#191916] transition-colors hover:border-[#0D5262] hover:bg-[#0D5262] hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="ویدیوی بعدی"
            className="flex h-10 w-10 items-center justify-center border border-[#c9c6bb] text-[#191916] transition-colors hover:border-[#0D5262] hover:bg-[#0D5262] hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Player + Playlist Grid */}
      <div className="grid grid-cols-1 border border-[#c9c6bb] lg:grid-cols-12">
        {/* Main Video Stage */}
        <div className="flex flex-col bg-[#191916] lg:col-span-8">
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            {isLoading && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/40">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              </div>
            )}

            <video
              key={activeVideo.id}
              ref={videoRef}
              src={activeVideo.src}
              controls
              playsInline
              preload="metadata"
              onLoadStart={() => setIsLoading(true)}
              onCanPlay={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
              className="h-full w-full object-contain"
            >
              مرورگر شما از پخش این ویدیو پشتیبانی نمی‌کند.
            </video>
          </div>

          {/* Active Video Caption Bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-[#2f2e29] bg-[#f5f4ef] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-[#0D5262] text-[11px] font-semibold text-white">
                {activeVideo.number}
              </span>
              <div>
                <p className="text-[10px] text-[#77756e]">زاویه دید فعلی</p>
                <h3 className="mt-1 font-serif text-base font-semibold leading-relaxed text-[#191916] sm:text-lg">
                  {activeVideo.caption}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 self-end border border-[#0D5262] px-4 py-2 text-[11px] font-medium text-[#0D5262] transition-colors hover:bg-[#0D5262] hover:text-white sm:self-center"
            >
              مشاهده زاویه بعدی ←
            </button>
          </div>
        </div>

        {/* Video Playlist Sidebar */}
        <div className="flex flex-col border-t border-[#c9c6bb] bg-[#f5f4ef] lg:col-span-4 lg:border-r lg:border-t-0">
          <div className="border-b border-[#c9c6bb] px-5 py-4">
            <p className="text-[11px] font-semibold text-[#191916]">
              فهرست ویدیوهای سایت (۷ زاویه)
            </p>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[#dedbd2]">
            {siteVideos.map((video, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => selectVideo(index)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex w-full items-center gap-3.5 px-5 py-4 text-right transition-colors ${
                    isActive
                      ? "bg-[#0D5262] text-white"
                      : "bg-transparent text-[#191916] hover:bg-[#ebe9e1]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center border text-[10px] font-semibold transition-colors ${
                      isActive
                        ? "border-white/40 bg-white/15 text-white"
                        : "border-[#c9c6bb] text-[#0D5262] group-hover:border-[#0D5262]"
                    }`}
                  >
                    {video.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs leading-6 ${
                        isActive
                          ? "font-semibold text-white"
                          : "font-medium text-[#191916]"
                      }`}
                    >
                      {video.caption}
                    </p>
                    {isActive && (
                      <span className="mt-0.5 inline-block text-[10px] text-white/75">
                        در حال نمایش
                      </span>
                    )}
                  </div>

                  <span
                    className={`shrink-0 transition-transform ${
                      isActive
                        ? "text-white"
                        : "text-[#77756e] group-hover:text-[#0D5262]"
                    }`}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
