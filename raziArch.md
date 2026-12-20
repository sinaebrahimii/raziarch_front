This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
app/
  dashboard/
    submissions/
      page.tsx
    page.tsx
  login/
    page.tsx
  register/
    page.tsx
  submissions/
    mysubmission/
      page.tsx
  favicon.ico
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
    bottom-navigation.tsx
    button.tsx
  SiteVideoGallery.tsx
features/
  auth/
    components/
      LoginForm.tsx
      RegisterationForm.tsx
  dashboard/
    components/
      DashboardData.tsx
      DashboardView.tsx
      MySubmissionsData.tsx
      MySubmissionsView.tsx
    api.ts
    types.ts
  submissions/
    components/
      SubmissionForm.tsx
    api.ts
    types.ts
lib/
  auth.ts
  utils.ts
public/
  fonts/
    Vazirmatn-Black.woff2
    Vazirmatn-Bold.woff2
    Vazirmatn-ExtraBold.woff2
    Vazirmatn-ExtraLight.woff2
    Vazirmatn-Light.woff2
    Vazirmatn-Medium.woff2
    Vazirmatn-Regular.woff2
    Vazirmatn-SemiBold.woff2
    Vazirmatn-Thin.woff2
    Vazirmatn[wght].woff2
  01.mp4
  02.mp4
  03.mp4
  04.mp4
  05.mp4
  06.mp4
  07.mp4
  arch.webp
  file.svg
  globe.svg
  login.webp
  next.svg
  vercel.svg
  window.svg
.gitignore
AGENTS.md
components.json
eslint.config.mjs
next.config.ts
package.json
raziArch.md
README.md
tsconfig.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="components/SiteVideoGallery.tsx">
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
</file>

<file path="app/submissions/mysubmission/page.tsx">
import Link from "next/link";
import MySubmissionsData from "@/features/dashboard/components/MySubmissionsData";

export default function MySubmissionsPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <Link href="/" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              مسابقه طراحی نمای ایرانی{" "}
            </div>
            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[15px]">
              کلینیک فوق‌ تخصصی چشم دکتر آریایی‌ تبار
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="border border-[#c9c6bb] px-4 py-2.5 text-xs transition-colors hover:border-[#191916]"
          >
            بازگشت به پنل کاربری →
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16">
        <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
          آرشیو آثار
        </p>

        <h1 className="font-serif text-3xl leading-[1.45] sm:text-4xl md:text-5xl">
          آثار ارسالی
          <br />
          <span className="text-[#0D5262]">من</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-8 text-[#55534d]">
          فهرست آثاری که تاکنون برای مسابقه ارسال کرده‌اید و فایل‌های هر اثر در
          ادامه نمایش داده می‌شود.
        </p>

        <div className="mt-10 border-t border-[#c9c6bb] pt-10 lg:mt-14">
          <MySubmissionsData />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span> مسابقه طراحی نمای ایرانی © تمامی حقوق محفوظ است.</span>
        {/* <span>مسابقه بین‌المللی معماری و مهندسی</span> */}
      </footer>
    </main>
  );
}
</file>

<file path="app/globals.css">
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --font-sans: var(--font-vazirmatn);
  --font-serif: var(--font-vazirmatn);
  --font-heading: var(--font-vazirmatn);
  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-sans);
  --font-mono: var(--font-geist-mono);
  --font-heading: var(--font-sans);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  html {
    @apply font-sans;
  }

  body {
    @apply bg-background text-foreground font-sans;
  }
}
</file>

<file path="app/layout.tsx">
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: "../public/fonts/Vazirmatn[wght].woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Razi Arch",
  description: "Razi Architecture",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
</file>

<file path="components/ui/bottom-navigation.tsx">
"use client";

import {
  createTabsController,
  TabsList,
  TabsPanel,
  Tabs as TabsPrimitive,
  TabsTab,
  TabsTabIcon,
} from "@ui-sdk/react/tabs";
import type React from "react";
import { cn } from "@/lib/utils";

/*
 * UI SDK's tabs as an app's bottom bar: the list is a `tablist` named
 * "Main" unless you name it, one tab stop, the arrow keys moving between
 * items by the reading direction (selecting them unless
 * `activation="manual"`, which waits for Enter or Space, as links want).
 * Each item opens the content of the same `value`, which unmounts when
 * another is selected unless it's `keepMounted`. The selected item is
 * `data-selected`. An item rendered as a link keeps its tab role.
 */

export { createTabsController as createBottomNavigationController };

type TabsPrimitiveProps = React.ComponentProps<typeof TabsPrimitive>;

export type BottomNavigationProps = Omit<TabsPrimitiveProps, "className"> & {
  /** Classes for the root, merged with its own. */
  className?: string;
};

export const BottomNavigation = (props: BottomNavigationProps) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive
      className={cn(
        "min-h-[calc(var(--spacing)*14+env(safe-area-inset-bottom,0px))] w-full",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationListProps = Omit<
  React.ComponentProps<typeof TabsList>,
  "className"
> & {
  /** Classes for the bar, merged with its own. */
  className?: string;
};

/**
 * The bar, fixed to the bottom of the viewport and clear of the home
 * indicator (`safe-area-inset-bottom`). Pass `static` in a class to place it
 * in a layout of your own.
 */
export const BottomNavigationList = (props: BottomNavigationListProps) => {
  const { "aria-label": ariaLabel = "Main", className, ...rest } = props;

  return (
    <TabsList
      aria-label={ariaLabel}
      className={cn(
        "border-t bg-background/60 backdrop-blur-sm fixed inset-x-0 bottom-0 z-10 flex min-h-14 w-full shrink-0 items-stretch justify-around pb-[env(safe-area-inset-bottom,0px)]",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationItemProps = Omit<
  React.ComponentProps<typeof TabsTab>,
  "className"
> & {
  /** Classes for the item, merged with its own. */
  className?: string;
};

/**
 * One destination. Give an item with only an icon an `aria-label`. A
 * disabled item keeps its focus, as the tabs pattern asks, but never
 * selects.
 */
export const BottomNavigationItem = (props: BottomNavigationItemProps) => {
  const { className, ...rest } = props;

  return (
    <TabsTab
      className={cn(
        "gap-0.5 p-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-selected:text-primary data-disabled:opacity-64 motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-5 has-data-[slot=bottom-navigation-item-label]:[&_svg:not([class*='size-'])]:size-4 group/bottom-navigation-item relative flex min-h-11 min-w-0 flex-1 cursor-pointer select-none flex-col items-center justify-center outline-none data-disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationItemIconProps = Omit<
  React.ComponentProps<typeof TabsTabIcon>,
  "className"
> & {
  /** Classes for the icon wrapper, merged with its own. */
  className?: string;
};

/** The item's icon, kept out of its name. `mirror` flips one that points a way in RTL. */
export const BottomNavigationItemIcon = (
  props: BottomNavigationItemIconProps
) => {
  const { className, ...rest } = props;

  return (
    <TabsTabIcon
      className={cn(
        "relative flex items-center justify-center",
        className
      )}
      {...rest}
    />
  );
};

export const BottomNavigationItemLabel = (
  props: React.ComponentProps<"span">
) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn("text-xs font-medium truncate", className)}
      data-slot="bottom-navigation-item-label"
      {...rest}
    />
  );
};

export type BottomNavigationContentProps = Omit<
  React.ComponentProps<typeof TabsPanel>,
  "className"
> & {
  /** Classes for the section, merged with its own. */
  className?: string;
};

export const BottomNavigationContent = (
  props: BottomNavigationContentProps
) => {
  const { className, ...rest } = props;

  return (
    <TabsPanel
      className={cn("outline-none min-h-0 flex-1", className)}
      {...rest}
    />
  );
};
</file>

<file path="components/ui/button.tsx">
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
</file>

<file path="features/dashboard/components/DashboardData.tsx">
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
</file>

<file path="features/dashboard/components/DashboardView.tsx">
import type { UserProfileResponse } from "../types";

interface DashboardViewProps {
  user: UserProfileResponse;
  canSubmit?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
});

const ROLE_LABELS: Record<string, string> = {
  leader: "سرگروه",
  owner: "سرگروه",
  captain: "سرگروه",
  member: "عضو تیم",
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return dateFormatter.format(date);
}

function formatRole(role: string): string {
  const key = role.trim().toLowerCase();
  return ROLE_LABELS[key] ?? role;
}

function InfoRow({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] tracking-wider text-[#77756e]">{label}</dt>
      <dd
        dir={ltr ? "ltr" : undefined}
        className={`mt-1.5 break-words text-sm text-[#191916] ${
          ltr ? "text-right font-sans" : ""
        }`}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

export default function DashboardView({ user, canSubmit }: DashboardViewProps) {
  const fullName = `${user.firstName} ${user.lastName}`.trim();
  const team = user.team;

  return (
    <div className="w-full min-w-0 space-y-12">
      {/* USER INFORMATION */}
      <section>
        {/* <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[10px] tracking-wider text-[#77756e]">
              اطلاعات کاربری
          </span>
          <span className="font-sans text-[10px] text-[#77756e]">
            شناسه کاربر: {user.id.toLocaleString("fa-IR")}
          </span>
        </div> */}

        <div className="mt-5 border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dedbd2] pb-6">
            <div className="min-w-0">
              <p className="text-[10px] tracking-wider text-[#77756e]">
                شرکت‌کننده
              </p>
              <h2 className="mt-1.5 font-serif text-2xl leading-tight sm:text-3xl">
                {fullName || "—"}
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#66645d]">
                {user.university || "—"}
                <span className="mx-2 text-[#aaa79c]">/</span>
                {user.fieldOfStudy || "—"}
              </p>
            </div>

            {typeof canSubmit === "boolean" && (
              <span
                className={`shrink-0 border px-3 py-1.5 font-sans text-[10px] ${
                  canSubmit
                    ? "border-[#0D5262] bg-[#0D5262]/5 text-[#0D5262]"
                    : "border-[#bd5736] bg-[#bd5736]/10 text-[#bd5736]"
                }`}
              >
                {canSubmit ? "مجاز به ارسال اثر" : "سقف ارسال تکمیل شده"}
              </span>
            )}
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="کد ملی" value={user.nationalCode} ltr />
            <InfoRow label="شماره تماس" value={user.phoneNumber} ltr />
            <InfoRow label="ایمیل" value={user.email} ltr />
            <InfoRow label="دانشگاه" value={user.university} />
            <InfoRow label="رشته تحصیلی" value={user.fieldOfStudy} />
            <InfoRow label="تاریخ ثبت‌نام" value={formatDate(user.createdAt)} />
          </dl>
        </div>
      </section>

      {/* TEAM */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[10px] tracking-wider text-[#77756e]">تیم</span>
          {team && (
            <span className="font-sans text-[10px] text-[#77756e]">
              {team.members.length.toLocaleString("fa-IR")} عضو
            </span>
          )}
        </div>

        {team ? (
          <div className="mt-5 border border-[#c9c6bb] bg-[#faf9f5]">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] p-5 sm:p-8">
              <div className="min-w-0">
                <p className="text-[10px] tracking-wider text-[#77756e]">
                  نام تیم
                </p>
                <h2 className="mt-1.5 font-serif text-xl leading-tight sm:text-2xl">
                  {team.name}
                </h2>
              </div>
              <p className="font-sans text-[10px] text-[#77756e]">
                تشکیل تیم: {formatDate(team.createdAt)}
              </p>
            </div>

            <ul className="divide-y divide-[#dedbd2]">
              {team.members.map((member) => (
                <li
                  key={member.id}
                  className="flex flex-col gap-3 p-5 transition-colors hover:bg-[#eceade] sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-[#0D5262]">•</span>
                      <p className="text-sm font-semibold text-[#191916]">
                        {`${member.firstName} ${member.lastName}`.trim() || "—"}
                      </p>
                    </div>
                    <p className="mt-1.5 pr-5 text-[11px] leading-6 text-[#66645d]">
                      {member.university || "—"}
                      <span className="mx-2 text-[#aaa79c]">/</span>
                      {member.fieldOfStudy || "—"}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 pr-5 text-left font-sans text-[11px] text-[#77756e]"
                    >
                      {member.email}
                    </p>
                  </div>

                  <span className="shrink-0 self-start border border-[#c9c6bb] bg-transparent px-3 py-1.5 font-sans text-[10px] text-[#0D5262] sm:self-auto">
                    {formatRole(member.roleInTeam)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-5 border border-dashed border-[#aaa79c] px-5 py-10 text-center">
            <p className="text-sm leading-8 text-[#55534d]">شما تیم ندارید.</p>
          </div>
        )}
      </section>
    </div>
  );
}
</file>

<file path="features/dashboard/components/MySubmissionsData.tsx">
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
</file>

<file path="features/dashboard/components/MySubmissionsView.tsx">
import Link from "next/link";
import type { UserSubmissionResponse } from "../types";

interface MySubmissionsViewProps {
  submissions: UserSubmissionResponse[];
  canSubmit?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
});

const CATEGORY_LABELS: Record<string, string> = {
  sheets: "شیت‌های پروژه",
  plans: "پلان‌ها",
  materials: "فایل‌های متریال",
};

function formatDate(value: string | null): string {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return dateFormatter.format(date);
}

function formatCategory(category: string): string {
  const key = category.trim().toLowerCase();
  return CATEGORY_LABELS[key] ?? category;
}

function SubmitButton() {
  return (
    <Link
      href="/dashboard/submissions"
      className="inline-block shrink-0 bg-[#0D5262] px-8 py-4 text-center text-xs font-semibold text-white transition-colors hover:bg-[#09424F]"
    >
      ارسال اثر جدید ←
    </Link>
  );
}

export default function MySubmissionsView({
  submissions,
  canSubmit,
}: MySubmissionsViewProps) {
  const hasSubmissions = submissions.length > 0;

  return (
    <div className="w-full min-w-0 space-y-10">
      {canSubmit === true && hasSubmissions && (
        <div className="flex flex-col gap-4 border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
          <p className="text-xs leading-6 text-[#55534d]">
            شما می‌توانید اثر جدیدی برای مسابقه ارسال کنید.
          </p>
          <SubmitButton />
        </div>
      )}

      {canSubmit === false && (
        <div className="border border-[#c9c6bb] bg-[#faf9f5] px-5 py-4 text-xs leading-6 text-[#66645d] sm:px-6">
          شما به سقف مجاز ارسال اثر رسیده‌اید.
        </div>
      )}

      {!hasSubmissions ? (
        <div className="border border-dashed border-[#aaa79c] px-5 py-14 text-center sm:py-20">
          <p className="font-serif text-xl leading-[1.6] text-[#191916] sm:text-2xl">
            هنوز هیچ اثری ارسال نکرده‌اید.
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-[#55534d]">
            اولین اثر خود را برای مسابقه ارسال کنید تا در این بخش نمایش داده شود.
          </p>

          {canSubmit === true && (
            <div className="mt-8 flex justify-center">
              <SubmitButton />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <article
              key={submission.submissionId}
              className="border border-[#c9c6bb] bg-[#faf9f5]"
            >
              <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-[10px] tracking-wider text-[#77756e]">
                    شماره اثر
                  </p>
                  <h2 className="mt-1.5 font-serif text-xl leading-tight sm:text-2xl">
                    {submission.submissionNumber.toLocaleString("fa-IR")}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="font-sans text-[10px] text-[#77756e]">
                    {submission.files.length.toLocaleString("fa-IR")} فایل
                  </p>
                  <p className="font-sans text-[10px] text-[#77756e]">
                    تاریخ ارسال: {formatDate(submission.submittedAt)}
                  </p>
                </div>
              </header>

              <div className="p-5 sm:p-6">
                <p className="text-[10px] tracking-wider text-[#77756e]">
                  فایل‌های ارسالی
                </p>

                {submission.files.length > 0 ? (
                  <ul className="mt-4 divide-y divide-[#dedbd2] border-t border-[#dedbd2]">
                    {submission.files.map((file, index) => (
                      <li
                        key={`${submission.submissionId}-${file.fileName}-${index}`}
                        className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                      >
                        <p
                          dir="ltr"
                          className="min-w-0 truncate text-left font-sans text-xs text-[#191916]"
                          title={file.fileName}
                        >
                          {file.fileName}
                        </p>

                        <span className="shrink-0 self-start border border-[#c9c6bb] px-3 py-1.5 font-sans text-[10px] text-[#0D5262] sm:self-auto">
                          {formatCategory(file.category)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 border-t border-[#dedbd2] pt-4 text-xs text-[#77756e]">
                    فایلی برای این اثر ثبت نشده است.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
</file>

<file path="features/dashboard/types.ts">
export interface UserTeamMemberResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  university: string;
  fieldOfStudy: string;
  roleInTeam: string;
}

export interface UserTeamResponse {
  id: number;
  name: string;
  createdAt: string;
  members: UserTeamMemberResponse[];
}

export interface UserProfileResponse {
  id: number;
  nationalCode: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  university: string;
  fieldOfStudy: string;
  createdAt: string;
  team: UserTeamResponse | null;
}

export interface CanSubmitResponse {
  canSubmit: boolean;
}

export interface SubmissionFileResponse {
  fileName: string;
  category: string;
}

export interface UserSubmissionResponse {
  submissionId: number;
  submissionNumber: number;
  submittedAt: string | null;
  files: SubmissionFileResponse[];
}
</file>

<file path="features/submissions/types.ts">
export type SubmissionField = "sheets" | "plans" | "materials";

export interface SubmissionFiles {
  sheets: File[];
  plans: File[];
  materials: File[];
}

export interface SubmissionCreatedResponse {
  submissionId: number;
  submissionNumber: number;
  submittedAt: string;
  sheetsCount: number;
  plansCount: number;
  materialsCount: number;
}

export interface SubmissionFieldConfig {
  min: number;
  max: number;
  extensions: string[];
  accept: string;
}

export const MAX_FILE_BYTES = 50 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 150 * 1024 * 1024;

export const SHEET_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
export const DOCUMENT_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg"];

export const SUBMISSION_FIELDS: Record<SubmissionField, SubmissionFieldConfig> = {
  sheets: {
    min: 1,
    max: 2,
    extensions: SHEET_EXTENSIONS,
    accept: ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
  },
  plans: {
    min: 1,
    max: 1,
    extensions: DOCUMENT_EXTENSIONS,
    accept: ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg",
  },
  materials: {
    min: 1,
    max: 1,
    extensions: DOCUMENT_EXTENSIONS,
    accept: ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg",
  },
};
</file>

<file path="public/file.svg">
<svg fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 13.5V5.41a1 1 0 0 0-.3-.7L9.8.29A1 1 0 0 0 9.08 0H1.5v13.5A2.5 2.5 0 0 0 4 16h8a2.5 2.5 0 0 0 2.5-2.5m-1.5 0v-7H8v-5H3v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1M9.5 5V2.12L12.38 5zM5.13 5h-.62v1.25h2.12V5zm-.62 3h7.12v1.25H4.5zm.62 3h-.62v1.25h7.12V11z" clip-rule="evenodd" fill="#666" fill-rule="evenodd"/></svg>
</file>

<file path="public/globe.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><g clip-path="url(#a)"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.27 14.1a6.5 6.5 0 0 0 3.67-3.45q-1.24.21-2.7.34-.31 1.83-.97 3.1M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.48-1.52a7 7 0 0 1-.96 0H7.5a4 4 0 0 1-.84-1.32q-.38-.89-.63-2.08a40 40 0 0 0 3.92 0q-.25 1.2-.63 2.08a4 4 0 0 1-.84 1.31zm2.94-4.76q1.66-.15 2.95-.43a7 7 0 0 0 0-2.58q-1.3-.27-2.95-.43a18 18 0 0 1 0 3.44m-1.27-3.54a17 17 0 0 1 0 3.64 39 39 0 0 1-4.3 0 17 17 0 0 1 0-3.64 39 39 0 0 1 4.3 0m1.1-1.17q1.45.13 2.69.34a6.5 6.5 0 0 0-3.67-3.44q.65 1.26.98 3.1M8.48 1.5l.01.02q.41.37.84 1.31.38.89.63 2.08a40 40 0 0 0-3.92 0q.25-1.2.63-2.08a4 4 0 0 1 .85-1.32 7 7 0 0 1 .96 0m-2.75.4a6.5 6.5 0 0 0-3.67 3.44 29 29 0 0 1 2.7-.34q.31-1.83.97-3.1M4.58 6.28q-1.66.16-2.95.43a7 7 0 0 0 0 2.58q1.3.27 2.95.43a18 18 0 0 1 0-3.44m.17 4.71q-1.45-.12-2.69-.34a6.5 6.5 0 0 0 3.67 3.44q-.65-1.27-.98-3.1" fill="#666"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>
</file>

<file path="public/next.svg">
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 394 80"><path fill="#000" d="M262 0h68.5v12.7h-27.2v66.6h-13.6V12.7H262V0ZM149 0v12.7H94v20.4h44.3v12.6H94v21h55v12.6H80.5V0h68.7zm34.3 0h-17.8l63.8 79.4h17.9l-32-39.7 32-39.6h-17.9l-23 28.6-23-28.6zm18.3 56.7-9-11-27.1 33.7h17.8l18.3-22.7z"/><path fill="#000" d="M81 79.3 17 0H0v79.3h13.6V17l50.2 62.3H81Zm252.6-.4c-1 0-1.8-.4-2.5-1s-1.1-1.6-1.1-2.6.3-1.8 1-2.5 1.6-1 2.6-1 1.8.3 2.5 1a3.4 3.4 0 0 1 .6 4.3 3.7 3.7 0 0 1-3 1.8zm23.2-33.5h6v23.3c0 2.1-.4 4-1.3 5.5a9.1 9.1 0 0 1-3.8 3.5c-1.6.8-3.5 1.3-5.7 1.3-2 0-3.7-.4-5.3-1s-2.8-1.8-3.7-3.2c-.9-1.3-1.4-3-1.4-5h6c.1.8.3 1.6.7 2.2s1 1.2 1.6 1.5c.7.4 1.5.5 2.4.5 1 0 1.8-.2 2.4-.6a4 4 0 0 0 1.6-1.8c.3-.8.5-1.8.5-3V45.5zm30.9 9.1a4.4 4.4 0 0 0-2-3.3 7.5 7.5 0 0 0-4.3-1.1c-1.3 0-2.4.2-3.3.5-.9.4-1.6 1-2 1.6a3.5 3.5 0 0 0-.3 4c.3.5.7.9 1.3 1.2l1.8 1 2 .5 3.2.8c1.3.3 2.5.7 3.7 1.2a13 13 0 0 1 3.2 1.8 8.1 8.1 0 0 1 3 6.5c0 2-.5 3.7-1.5 5.1a10 10 0 0 1-4.4 3.5c-1.8.8-4.1 1.2-6.8 1.2-2.6 0-4.9-.4-6.8-1.2-2-.8-3.4-2-4.5-3.5a10 10 0 0 1-1.7-5.6h6a5 5 0 0 0 3.5 4.6c1 .4 2.2.6 3.4.6 1.3 0 2.5-.2 3.5-.6 1-.4 1.8-1 2.4-1.7a4 4 0 0 0 .8-2.4c0-.9-.2-1.6-.7-2.2a11 11 0 0 0-2.1-1.4l-3.2-1-3.8-1c-2.8-.7-5-1.7-6.6-3.2a7.2 7.2 0 0 1-2.4-5.7 8 8 0 0 1 1.7-5 10 10 0 0 1 4.3-3.5c2-.8 4-1.2 6.4-1.2 2.3 0 4.4.4 6.2 1.2 1.8.8 3.2 2 4.3 3.4 1 1.4 1.5 3 1.5 5h-5.8z"/></svg>
</file>

<file path="public/vercel.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1155 1000"><path d="m577.3 0 577.4 1000H0z" fill="#fff"/></svg>
</file>

<file path="public/window.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.5 2.5h13v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM0 1h16v11.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 12.5zm3.75 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M7 4.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m1.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5" fill="#666"/></svg>
</file>

<file path=".gitignore">
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
</file>

<file path="AGENTS.md">
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
</file>

<file path="components.json">
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default",
  "menuAccent": "subtle",
  "registries": {}
}
</file>

<file path="eslint.config.mjs">
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
</file>

<file path="next.config.ts">
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
</file>

<file path="raziArch.md">
This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
app/
  favicon.ico
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
    button.tsx
lib/
  utils.ts
public/
  fonts/
    Vazirmatn-Black.woff2
    Vazirmatn-Bold.woff2
    Vazirmatn-ExtraBold.woff2
    Vazirmatn-ExtraLight.woff2
    Vazirmatn-Light.woff2
    Vazirmatn-Medium.woff2
    Vazirmatn-Regular.woff2
    Vazirmatn-SemiBold.woff2
    Vazirmatn-Thin.woff2
    Vazirmatn[wght].woff2
  file.svg
  globe.svg
  next.svg
  vercel.svg
  window.svg
.gitignore
AGENTS.md
components.json
eslint.config.mjs
next.config.ts
package.json
README.md
tsconfig.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="app/globals.css">
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-sans);
  --font-mono: var(--font-geist-mono);
  --font-heading: var(--font-sans);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
  html {
    @apply font-sans;
  }
}
</file>

<file path="app/layout.tsx">
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
</file>

<file path="app/page.tsx">
const stats = [
  { label: "مهلت ثبت‌نام", value: "۱۵ بهمن ۱۴۰۵" },
  { label: "مجموع جوایز", value: "۵۰,۰۰۰ دلار" },
  { label: "شرایط شرکت", value: "دانشجویان و متخصصان" },
  { label: "نحوه برگزاری", value: "بین‌المللی و آنلاین" },
];

const topics = [
  {
    number: "۰۱",
    title: "نوآوری در طراحی",
    description:
      "خلق راهکارهای نوآورانه در معماری با تمرکز بر فرم، عملکرد و فناوری‌های نوین.",
  },
  {
    number: "۰۲",
    title: "پایداری و محیط زیست",
    description:
      "استفاده از مصالح پایدار، کاهش مصرف انرژی و توجه به چرخه عمر ساختمان.",
  },
];

const timeline = [
  { date: "۱۵ آذر ۱۴۰۵", title: "آغاز ثبت‌نام" },
  { date: "۱۵ بهمن ۱۴۰۵", title: "پایان ثبت‌نام" },
  { date: "۲۰ اسفند ۱۴۰۵", title: "مهلت ارسال آثار" },
  { date: "۱۵ فروردین ۱۴۰۶", title: "اعلام نتایج" },
];

export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f4ef] text-[#191916]">
      {/* HEADER */}
      <header className="border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-6 px-5 py-4 md:px-9">
          <a href="#" className="shrink-0">
            <div className="font-serif text-2xl tracking-tight md:text-3xl">
              رویداد ۱۴۰۵
            </div>
            <div className="mt-1 text-[9px] tracking-[0.12em] text-[#77756e] md:text-[10px]">
              INTERNATIONAL ARCHITECTURE COMPETITION
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium md:flex">
            <a href="#brief" className="transition-colors hover:text-[#bd5736]">
              معرفی مسابقه
            </a>
            <a
              href="#topics"
              className="transition-colors hover:text-[#bd5736]"
            >
              محورهای مسابقه
            </a>
            <a
              href="#timeline"
              className="transition-colors hover:text-[#bd5736]"
            >
              زمان‌بندی
            </a>
            <a
              href="#register"
              className="transition-colors hover:text-[#bd5736]"
            >
              ثبت‌نام
            </a>
          </nav>

          <a
            href="#register"
            className="shrink-0 bg-[#bd5736] px-4 py-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#a4472b] md:px-6"
          >
            ثبت‌نام در مسابقه ←
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="grid border-b border-[#c9c6bb] lg:grid-cols-2">
        {/* Text */}
        <div className="flex flex-col justify-center px-6 py-14 md:px-12 md:py-20 lg:min-h-[590px]">
          <div className="mb-6 text-[11px] tracking-[0.1em] text-[#77756e]">
            ۰۱ // مسابقه معماری ۱۴۰۵
          </div>

          <h1 className="max-w-[680px] font-serif text-5xl leading-[1.35] tracking-tight md:text-6xl lg:text-[76px]">
            معماری فراتر
            <br />
            از فرم؛
            <br />
            <span className="text-[#bd5736]">اندیشه، فضا</span>
            <br />و ساختار
          </h1>

          <p className="mt-7 max-w-[480px] text-sm leading-8 text-[#55534d] md:text-[15px]">
            رویدادی بین‌المللی برای گردهمایی معماران و طراحان؛ فرصتی برای کشف
            ایده‌های نو، تجربه مرزهای تازه طراحی و ارائه راهکارهایی متفاوت برای
            معماری آینده.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#register"
              className="bg-[#191916] px-7 py-4 text-xs font-medium text-white transition-colors hover:bg-[#bd5736]"
            >
              ثبت‌نام و ارسال اثر ←
            </a>
            <a
              href="#brief"
              className="border border-[#c9c6bb] px-7 py-4 text-xs transition-colors hover:border-[#191916]"
            >
              مشاهده جزئیات مسابقه
            </a>
          </div>

          <p className="mt-7 text-[10px] leading-6 text-[#77756e]">
            آخرین مهلت ثبت‌نام: ۱۵ بهمن ۱۴۰۵
            <span className="mx-2">•</span>
            ویژه دانشجویان و متخصصان
          </p>
        </div>

        {/* Image Placeholder */}
        <div className="relative min-h-[350px] overflow-hidden border-t border-[#c9c6bb] bg-[#dedbd2] lg:min-h-[590px] lg:border-r lg:border-t-0">
          {/* Later replace this div with next/image */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#d8d6cc] via-[#c6c4b9] to-[#aaa99f]">
            <div className="text-center text-[#77756e]">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border border-[#99968c] text-2xl">
                +
              </div>
              <p className="text-sm">محل قرارگیری تصویر اصلی</p>
              <p className="mt-2 text-[10px] tracking-wider">
                HERO ARCHITECTURAL IMAGE
              </p>
            </div>
          </div>

          <div className="absolute bottom-5 right-5 border border-white/50 bg-[#f5f4ef]/80 px-4 py-3 backdrop-blur-sm">
            <p className="text-[9px] text-[#77756e]">موضوع مسابقه</p>
            <p className="mt-1 text-xs">معماری و مهندسی سازه</p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 border-b border-[#c9c6bb] md:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={item.label}
            className={`px-6 py-6 md:px-8 ${
              index !== 0 ? "border-r border-[#c9c6bb]" : ""
            } ${index >= 2 ? "border-t border-[#c9c6bb] md:border-t-0" : ""}`}
          >
            <p className="text-[10px] text-[#77756e]">{item.label}</p>
            <p className="mt-2 text-xs font-semibold md:text-sm">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* BRIEF */}
      <section
        id="brief"
        className="grid border-b border-[#c9c6bb] lg:grid-cols-2"
      >
        <div className="px-6 py-12 md:px-12 md:py-16">
          <p className="mb-6 text-[10px] tracking-wider text-[#77756e]">
            ۰۲ // معرفی مسابقه
          </p>

          <h2 className="max-w-[600px] font-serif text-4xl leading-[1.6] md:text-5xl">
            نگاهی تازه به
            <br />
            <span className="text-[#bd5736]">معماری آینده</span>
          </h2>

          <p className="mt-6 max-w-[490px] text-sm leading-8 text-[#66645d]">
            این مسابقه بستری برای ارائه ایده‌های خلاقانه و رویکردهای نوین در
            طراحی معماری است. شرکت‌کنندگان دعوت می‌شوند تا با نگاهی متفاوت به
            فضا، ساختار و ارتباط انسان با محیط پیرامون، راهکارهای خود را ارائه
            دهند.
          </p>
        </div>

        <div
          id="topics"
          className="grid border-t border-[#c9c6bb] sm:grid-cols-2 lg:border-r lg:border-t-0"
        >
          {topics.map((topic, index) => (
            <div
              key={topic.number}
              className={`flex flex-col justify-between px-6 py-10 md:px-8 md:py-12 ${
                index === 1 ? "border-r border-[#c9c6bb]" : ""
              }`}
            >
              <div>
                <span className="text-[11px] text-[#bd5736]">
                  {topic.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{topic.title}</h3>
                <p className="mt-4 text-xs leading-7 text-[#66645d]">
                  {topic.description}
                </p>
              </div>

              {/* Diagram Placeholder */}
              <div className="mt-8 flex h-20 items-center justify-center border-t border-[#dedbd2]">
                <div className="h-9 w-20 border border-[#aaa79c]">
                  <div className="mr-5 mt-3 h-5 w-10 border-r border-t border-[#aaa79c]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section
        id="timeline"
        className="border-b border-[#c9c6bb] px-6 py-12 md:px-9 md:py-14"
      >
        <p className="mb-10 text-[10px] tracking-wider text-[#77756e]">
          ۰۳ // برنامه زمانی
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {timeline.map((item, index) => (
            <div key={item.date} className="relative">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#bd5736]" />
                <span className="text-xs font-semibold">{item.date}</span>
                <div className="hidden h-px flex-1 bg-[#c9c6bb] lg:block" />
              </div>
              <p className="pr-5 text-xs text-[#66645d]">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REGISTRATION */}
      <section
        id="register"
        className="grid border-b border-[#c9c6bb] lg:grid-cols-2"
      >
        <div className="px-6 py-12 md:px-12 md:py-16">
          <p className="mb-6 text-[10px] tracking-wider text-[#77756e]">
            ۰۴ // همراهی با رویداد
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">ثبت‌نام در مسابقه</h2>

          <p className="mt-6 max-w-sm text-sm leading-8 text-[#66645d]">
            ایده خود را به اشتراک بگذارید و بخشی از این تجربه خلاقانه و
            بین‌المللی باشید.
          </p>
        </div>

        <div className="border-t border-[#c9c6bb] px-6 py-12 md:px-12 md:py-14 lg:border-r lg:border-t-0">
          <form className="space-y-7">
            <div>
              <label className="mb-3 block text-[10px] text-[#77756e]">
                نام و نام خانوادگی / سرگروه
              </label>
              <input
                type="text"
                placeholder="نام کامل خود را وارد کنید"
                className="w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] text-[#77756e]">
                آدرس ایمیل
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                dir="ltr"
                className="w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
              />
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label className="mb-3 block text-[10px] text-[#77756e]">
                  دانشگاه / مؤسسه
                </label>
                <input
                  type="text"
                  placeholder="نام دانشگاه یا شرکت"
                  className="w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none focus:border-[#bd5736]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[10px] text-[#77756e]">
                  نوع شرکت‌کننده
                </label>
                <select
                  defaultValue=""
                  className="w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none focus:border-[#bd5736]"
                >
                  <option value="" disabled>
                    انتخاب کنید
                  </option>
                  <option value="student">دانشجو</option>
                  <option value="professional">متخصص</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#bd5736] px-7 py-4 text-xs font-medium text-white transition-colors hover:bg-[#a4472b]"
            >
              ارسال اطلاعات ثبت‌نام ←
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-4 px-6 py-7 text-[10px] text-[#77756e] md:flex-row md:items-center md:px-9">
        <span>رویداد ۱۴۰۵ © تمامی حقوق محفوظ است.</span>
        <span>مسابقه بین‌المللی معماری و مهندسی</span>
      </footer>
    </main>
  );
}
</file>

<file path="components/ui/button.tsx">
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
</file>

<file path="lib/utils.ts">
export { cn } from "cn"
</file>

<file path="public/file.svg">
<svg fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 13.5V5.41a1 1 0 0 0-.3-.7L9.8.29A1 1 0 0 0 9.08 0H1.5v13.5A2.5 2.5 0 0 0 4 16h8a2.5 2.5 0 0 0 2.5-2.5m-1.5 0v-7H8v-5H3v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1M9.5 5V2.12L12.38 5zM5.13 5h-.62v1.25h2.12V5zm-.62 3h7.12v1.25H4.5zm.62 3h-.62v1.25h7.12V11z" clip-rule="evenodd" fill="#666" fill-rule="evenodd"/></svg>
</file>

<file path="public/globe.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><g clip-path="url(#a)"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.27 14.1a6.5 6.5 0 0 0 3.67-3.45q-1.24.21-2.7.34-.31 1.83-.97 3.1M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.48-1.52a7 7 0 0 1-.96 0H7.5a4 4 0 0 1-.84-1.32q-.38-.89-.63-2.08a40 40 0 0 0 3.92 0q-.25 1.2-.63 2.08a4 4 0 0 1-.84 1.31zm2.94-4.76q1.66-.15 2.95-.43a7 7 0 0 0 0-2.58q-1.3-.27-2.95-.43a18 18 0 0 1 0 3.44m-1.27-3.54a17 17 0 0 1 0 3.64 39 39 0 0 1-4.3 0 17 17 0 0 1 0-3.64 39 39 0 0 1 4.3 0m1.1-1.17q1.45.13 2.69.34a6.5 6.5 0 0 0-3.67-3.44q.65 1.26.98 3.1M8.48 1.5l.01.02q.41.37.84 1.31.38.89.63 2.08a40 40 0 0 0-3.92 0q.25-1.2.63-2.08a4 4 0 0 1 .85-1.32 7 7 0 0 1 .96 0m-2.75.4a6.5 6.5 0 0 0-3.67 3.44 29 29 0 0 1 2.7-.34q.31-1.83.97-3.1M4.58 6.28q-1.66.16-2.95.43a7 7 0 0 0 0 2.58q1.3.27 2.95.43a18 18 0 0 1 0-3.44m.17 4.71q-1.45-.12-2.69-.34a6.5 6.5 0 0 0 3.67 3.44q-.65-1.27-.98-3.1" fill="#666"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>
</file>

<file path="public/next.svg">
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 394 80"><path fill="#000" d="M262 0h68.5v12.7h-27.2v66.6h-13.6V12.7H262V0ZM149 0v12.7H94v20.4h44.3v12.6H94v21h55v12.6H80.5V0h68.7zm34.3 0h-17.8l63.8 79.4h17.9l-32-39.7 32-39.6h-17.9l-23 28.6-23-28.6zm18.3 56.7-9-11-27.1 33.7h17.8l18.3-22.7z"/><path fill="#000" d="M81 79.3 17 0H0v79.3h13.6V17l50.2 62.3H81Zm252.6-.4c-1 0-1.8-.4-2.5-1s-1.1-1.6-1.1-2.6.3-1.8 1-2.5 1.6-1 2.6-1 1.8.3 2.5 1a3.4 3.4 0 0 1 .6 4.3 3.7 3.7 0 0 1-3 1.8zm23.2-33.5h6v23.3c0 2.1-.4 4-1.3 5.5a9.1 9.1 0 0 1-3.8 3.5c-1.6.8-3.5 1.3-5.7 1.3-2 0-3.7-.4-5.3-1s-2.8-1.8-3.7-3.2c-.9-1.3-1.4-3-1.4-5h6c.1.8.3 1.6.7 2.2s1 1.2 1.6 1.5c.7.4 1.5.5 2.4.5 1 0 1.8-.2 2.4-.6a4 4 0 0 0 1.6-1.8c.3-.8.5-1.8.5-3V45.5zm30.9 9.1a4.4 4.4 0 0 0-2-3.3 7.5 7.5 0 0 0-4.3-1.1c-1.3 0-2.4.2-3.3.5-.9.4-1.6 1-2 1.6a3.5 3.5 0 0 0-.3 4c.3.5.7.9 1.3 1.2l1.8 1 2 .5 3.2.8c1.3.3 2.5.7 3.7 1.2a13 13 0 0 1 3.2 1.8 8.1 8.1 0 0 1 3 6.5c0 2-.5 3.7-1.5 5.1a10 10 0 0 1-4.4 3.5c-1.8.8-4.1 1.2-6.8 1.2-2.6 0-4.9-.4-6.8-1.2-2-.8-3.4-2-4.5-3.5a10 10 0 0 1-1.7-5.6h6a5 5 0 0 0 3.5 4.6c1 .4 2.2.6 3.4.6 1.3 0 2.5-.2 3.5-.6 1-.4 1.8-1 2.4-1.7a4 4 0 0 0 .8-2.4c0-.9-.2-1.6-.7-2.2a11 11 0 0 0-2.1-1.4l-3.2-1-3.8-1c-2.8-.7-5-1.7-6.6-3.2a7.2 7.2 0 0 1-2.4-5.7 8 8 0 0 1 1.7-5 10 10 0 0 1 4.3-3.5c2-.8 4-1.2 6.4-1.2 2.3 0 4.4.4 6.2 1.2 1.8.8 3.2 2 4.3 3.4 1 1.4 1.5 3 1.5 5h-5.8z"/></svg>
</file>

<file path="public/vercel.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1155 1000"><path d="m577.3 0 577.4 1000H0z" fill="#fff"/></svg>
</file>

<file path="public/window.svg">
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.5 2.5h13v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM0 1h16v11.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 12.5zm3.75 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M7 4.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m1.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5" fill="#666"/></svg>
</file>

<file path=".gitignore">
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
</file>

<file path="AGENTS.md">
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
</file>

<file path="components.json">
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default",
  "menuAccent": "subtle",
  "registries": {}
}
</file>

<file path="eslint.config.mjs">
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
</file>

<file path="next.config.ts">
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
</file>

<file path="package.json">
{
  "name": "raziarch",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@base-ui/react": "^1.9.0",
    "class-variance-authority": "^0.7.1",
    "cn": "^0.5.2",
    "lucide-react": "^1.94.0",
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "shadcn": "^4.24.1",
    "tw-animate-css": "^1.5.0"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.3",
    "tailwindcss": "4.3.3",
    "typescript": "^5"
  }
}
</file>

<file path="README.md">
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
</file>

<file path="tsconfig.json">
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
</file>

</files>
</file>

<file path="README.md">
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
</file>

<file path="tsconfig.json">
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
</file>

<file path="app/dashboard/submissions/page.tsx">
import Link from "next/link";
import SubmissionForm from "@/features/submissions/components/SubmissionForm";

export default function SubmissionsPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <Link href="/" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              مسابقه طراحی نمای ایرانی{" "}
            </div>
            <div className="mt-1 hidden text-[25px] tracking-[0.12em] text-[#77756e] sm:block md:text-[10px]">
              INTERNATIONAL ARCHITECTURE COMPETITION
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="border border-[#c9c6bb] px-4 py-2.5 text-xs transition-colors hover:border-[#191916]"
          >
            بازگشت به پنل کاربری →
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT GRID */}
      <section className="mx-auto grid w-full max-w-[1600px] grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-12">
        {/* Right Sidebar (RTL): Submission Info & Guidelines */}
        <aside className="min-w-0 px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16 lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
              سامانه ارسال آثار
            </p>

            <h1 className="font-serif text-3xl leading-[1.45] sm:text-4xl md:text-5xl">
              ارسال آثار و
              <br />
              <span className="text-[#0D5262]">مدارک مسابقه</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#55534d]">
              شیت‌های پروژه، پلان و فایل متریال خود را در بخش‌های مشخص‌شده
              بارگذاری کنید تا پس از بررسی اولیه، آثار شما در سامانه ثبت شود.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#c9c6bb] pt-8 text-xs text-[#66645d]">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">شیت‌های پروژه:</strong> ۱
                  تا ۲ فایل تصویری با فرمت JPG، PNG یا WebP
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">پلان‌ها:</strong> ۱ فایل با
                  فرمت PDF، PNG یا JPG
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">فایل‌های متریال:</strong> ۱
                  فایل با فرمت PDF، PNG یا JPG
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">محدودیت حجم:</strong>{" "}
                  حداکثر ۵۰ مگابایت برای هر فایل و ۱۵۰ مگابایت برای مجموع
                  فایل‌ها
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">سقف ارسال:</strong> هر
                  شرکت‌کننده حداکثر ۳ اثر می‌تواند ارسال کند.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Left Column (RTL): The Submission Form */}
        <div className="min-w-0 border-t border-[#c9c6bb] px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16 lg:col-span-7 lg:border-r lg:border-t-0">
          <SubmissionForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span>رویداد ۱۴۰۵ © تمامی حقوق محفوظ است.</span>
      </footer>
    </main>
  );
}
</file>

<file path="app/login/page.tsx">
"use client";

import Link from "next/link";
import { ImageDithering } from "@paper-design/shaders-react";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main
      dir="rtl"
      className="grid min-h-screen w-full grid-cols-1 bg-[#f5f4ef] font-serif text-[#191916] lg:grid-cols-2"
    >
      {/* RIGHT SECTION: CENTERED LOGIN FORM */}
      <section className="flex min-w-0 flex-col justify-between px-5 py-8 sm:px-8 md:px-12 lg:py-10">
        <header className="flex items-center justify-between border-b border-[#c9c6bb] pb-5">
          <Link href="/" className="min-w-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl">
              مسابقه طراحی نمای ایرانی{" "}
            </div>
            <div className="mt-1 text-[9px] tracking-[0.12em] text-[#77756e]">
              INTERNATIONAL ARCHITECTURE COMPETITION
            </div>
          </Link>

          <Link
            href="/"
            className="text-xs text-[#77756e] transition-colors hover:text-[#bd5736]"
          >
            بازگشت به صفحه اصلی
          </Link>
        </header>

        <div className="mx-auto my-12 w-full max-w-md">
          <h1 className="mb-8 font-serif text-3xl leading-tight sm:text-4xl">
            ورود به <span className="text-[#bd5736]">پنل کاربری</span>
          </h1>
          <LoginForm />
        </div>

        <footer className="border-t border-[#c9c6bb] pt-5 font-sans text-[10px] font-medium text-[#77756e]">
          تمامی حقوق محفوظ است.
        </footer>
      </section>

      {/* LEFT SECTION: IMAGE DITHERING SHADER */}
      <section className="relative min-h-[360px] w-full min-w-0 overflow-hidden border-t border-[#c9c6bb] bg-[#1b1d0c] lg:min-h-screen lg:border-r lg:border-t-0">
        <ImageDithering
          style={{ width: "100%", height: "100%" }}
          image="/login.webp"
          colorBack="#1b1d0c"
          colorFront="#b41d1d"
          colorHighlight="#f2ffbd"
          scale={1.03}
          type="4x4"
          originalColors={false}
          inverted={false}
          size={0.1}
          colorSteps={4}
          fit="cover"
        />
      </section>
    </main>
  );
}
</file>

<file path="features/auth/components/LoginForm.tsx">
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { setAuthTokens } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/utils";

interface LoginResponse {
  token?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
}

export interface LoginFormValues {
  phoneNumber: string;
  password: string;
}

function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

const defaultValues: LoginFormValues = {
  phoneNumber: "",
  password: "",
};

async function extractErrorMessage(response: Response): Promise<string> {
  if (response.status === 401) {
    return "شماره موبایل یا رمز عبور نادرست است.";
  }

  const fallback = "خطایی در ورود به حساب رخ داد. لطفاً دوباره تلاش کنید.";
  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (typeof data === "string" && data.trim()) return data;
      if (data?.errors && typeof data.errors === "object") {
        const firstError = Object.values(data.errors).flat()[0];
        if (typeof firstError === "string") return firstError;
      }
      if (typeof data?.title === "string") return data.title;
      if (typeof data?.message === "string") return data.message;
    } else {
      const text = await response.text();
      if (text.trim()) return text.replace(/^"|"$/g, "");
    }
  } catch {
    return fallback;
  }

  return fallback;
}

async function loginUser(values: LoginFormValues): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phoneNumber: values.phoneNumber.trim(),
      password: values.password,
    }),
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}

function FieldError({ errors }: { errors: unknown[] }) {
  const messages = errors.filter(Boolean).map(String);
  if (messages.length === 0) return null;
  return (
    <p role="alert" className="mt-2 font-sans text-[11px] text-[#bd5736]">
      {messages[0]}
    </p>
  );
}

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      setApiError(null);

      try {
        const result = await loginUser(value);
        const accessToken = result.accessToken ?? result.token;

        if (!accessToken) {
          throw new Error("توکن احراز هویت از سرور دریافت نشد.");
        }

        await setAuthTokens(accessToken, result.refreshToken);
        router.push("/dashboard");
      } catch (err) {
        setApiError(
          err instanceof Error
            ? err.message
            : "خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.",
        );
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      noValidate
      className="w-full min-w-0 space-y-8 font-serif"
    >
      <div>
        <span className="text-[10px] tracking-wider text-[#77756e]">
          ۰۱ — اطلاعات ورود
        </span>
        <p className="mt-2 text-xs leading-6 text-[#66645d]">
          شماره موبایل و رمز عبور ثبت‌شده هنگام ثبت‌نام را وارد کنید.
        </p>
      </div>

      <div className="space-y-6">
        {/* Phone Number */}
        <form.Field
          name="phoneNumber"
          validators={{
            onBlur: ({ value }) => {
              if (!value.trim()) return "شماره موبایل الزامی است.";
              if (!/^09\d{9}$/.test(value)) {
                return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
              }
              return undefined;
            },
            onSubmit: ({ value }) => {
              if (!value.trim()) return "شماره موبایل الزامی است.";
              if (!/^09\d{9}$/.test(value)) {
                return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <div className="min-w-0">
              <label
                htmlFor={field.name}
                className="mb-2 block text-[11px] text-[#77756e]"
              >
                شماره موبایل *
              </label>
              <input
                id={field.name}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={11}
                dir="ltr"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(
                    toEnglishDigits(e.target.value).replace(/\D/g, ""),
                  )
                }
                placeholder="09123456789"
                className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
              />
              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>

        {/* Password */}
        <form.Field
          name="password"
          validators={{
            onBlur: ({ value }) =>
              !value ? "رمز عبور الزامی است." : undefined,
            onSubmit: ({ value }) =>
              !value ? "رمز عبور الزامی است." : undefined,
          }}
        >
          {(field) => (
            <div className="min-w-0">
              <label
                htmlFor={field.name}
                className="mb-2 block text-[11px] text-[#77756e]"
              >
                رمز عبور *
              </label>
              <div className="relative flex items-center border-b border-[#c9c6bb] focus-within:border-[#bd5736]">
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="shrink-0 pl-3 text-[11px] text-[#77756e] transition-colors hover:text-[#191916]"
                >
                  {showPassword ? "پنهان" : "نمایش"}
                </button>
                <input
                  id={field.name}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  dir="ltr"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="رمز عبور خود را وارد کنید"
                  className="block w-full bg-transparent py-3 text-left font-sans text-sm outline-none placeholder:text-right placeholder:font-serif placeholder:text-[#aaa79c]"
                />
              </div>
              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>
      </div>

      {/* API ERROR BANNER */}
      {apiError && (
        <div
          role="alert"
          className="border border-[#bd5736] bg-[#bd5736]/10 px-4 py-3 text-xs leading-6 text-[#bd5736]"
        >
          {apiError}
        </div>
      )}

      {/* SUBMIT BAR */}
      <div className="border-t border-[#c9c6bb] pt-6">
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#bd5736] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#a4472b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "در حال بررسی اطلاعات..."
                : "ورود به پنل کاربری ←"}
            </button>
          )}
        </form.Subscribe>
      </div>

      {/* REGISTER REDIRECT */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-[#c9c6bb] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#66645d]">
          هنوز در مسابقه ثبت‌نام نکرده‌اید؟
        </p>
        <Link
          href="/register"
          className="shrink-0 border border-[#191916] px-6 py-3 text-xs font-medium text-[#191916] transition-colors hover:bg-[#191916] hover:text-white"
        >
          ایجاد حساب و ثبت‌نام ←
        </Link>
      </div>
    </form>
  );
}
</file>

<file path="features/dashboard/api.ts">
import { getAccessToken } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/utils";
import type {
  CanSubmitResponse,
  UserProfileResponse,
  UserSubmissionResponse,
} from "./types";

async function extractErrorMessage(response: Response): Promise<string> {
  if (response.status === 401) {
    return "نشست شما منقضی شده است. لطفاً دوباره وارد حساب کاربری شوید.";
  }

  if (response.status === 404) {
    return "اطلاعات کاربری شما یافت نشد.";
  }

  const fallback = "خطایی در دریافت اطلاعات رخ داد. لطفاً دوباره تلاش کنید.";

  try {
    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (typeof data === "string" && data.trim()) return data;
      if (typeof data?.message === "string" && data.message.trim()) {
        return data.message;
      }
      if (typeof data?.detail === "string" && data.detail.trim()) {
        return data.detail;
      }
      if (typeof data?.title === "string" && data.title.trim()) {
        return data.title;
      }
    } else {
      const text = await response.text();
      if (text.trim()) return text.replace(/^"|"$/g, "");
    }
  } catch {
    // Fall back to generic message if body cannot be parsed
  }

  return fallback;
}

async function authorizedGet<T>(path: string): Promise<T> {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("برای مشاهده این بخش ابتدا وارد حساب کاربری خود شوید.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
  }).catch(() => {
    throw new Error(
      "ارتباط با سرور برقرار نشد. لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.",
    );
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}

export async function getCurrentUser(): Promise<UserProfileResponse> {
  return authorizedGet<UserProfileResponse>("/api/users/me");
}

export async function getCanSubmit(): Promise<CanSubmitResponse> {
  return authorizedGet<CanSubmitResponse>("/api/users/me/can-submit");
}

export async function getMySubmissions(): Promise<UserSubmissionResponse[]> {
  return authorizedGet<UserSubmissionResponse[]>("/api/submissions/me");
}
</file>

<file path="features/submissions/api.ts">
import { getAccessToken } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/utils";
import type {
  SubmissionCreatedResponse,
  SubmissionField,
  SubmissionFiles,
} from "./types";

async function extractErrorMessage(response: Response): Promise<string> {
  if (response.status === 401) {
    return "نشست شما منقضی شده است. لطفاً دوباره وارد حساب کاربری شوید.";
  }

  const fallback = "خطایی در ارسال آثار رخ داد. لطفاً دوباره تلاش کنید.";

  try {
    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (typeof data === "string" && data.trim()) return data;
      if (typeof data?.message === "string" && data.message.trim()) {
        return data.message;
      }
      if (typeof data?.detail === "string" && data.detail.trim()) {
        return data.detail;
      }
      if (typeof data?.title === "string" && data.title.trim()) {
        return data.title;
      }
    } else {
      const text = await response.text();
      if (text.trim()) return text.replace(/^"|"$/g, "");
    }
  } catch {
    // Fall back to generic message if body cannot be parsed
  }

  return fallback;
}

export async function createSubmission(
  files: SubmissionFiles,
): Promise<SubmissionCreatedResponse> {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("برای ارسال آثار ابتدا وارد حساب کاربری خود شوید.");
  }

  const formData = new FormData();

  (["sheets", "plans", "materials"] as SubmissionField[]).forEach((field) => {
    files[field].forEach((file) => {
      formData.append(field, file, file.name);
    });
  });

  const response = await fetch(`${API_BASE_URL}/api/submissions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}
</file>

<file path="lib/auth.ts">
"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

const isProd = process.env.NODE_ENV === "production";

export async function setAuthTokens(
  accessToken: string,
  refreshToken?: string,
) {
  const cookieStore = await cookies();

  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    secure: isProd, // Allows http://localhost in dev, enforces HTTPS in prod
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days (match your JWT expiration)
  });

  if (refreshToken) {
    cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }
}

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
}

export async function clearAuthTokens() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
}

export async function logout() {
  await clearAuthTokens();
  redirect("/");
}
</file>

<file path="lib/utils.ts">
export { cn } from "cn";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
</file>

<file path="package.json">
{
  "name": "raziarch",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@base-ui/react": "^1.9.0",
    "@paper-design/shaders-react": "^0.0.84",
    "@tanstack/react-form": "^1.33.6",
    "@tanstack/react-form-nextjs": "^1.33.6",
    "@ui-sdk/core": "^0.1.0-beta.26",
    "@ui-sdk/react": "^0.1.0-beta.26",
    "class-variance-authority": "^0.7.1",
    "cn": "^0.5.2",
    "lucide-react": "^1.94.0",
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "shadcn": "^4.24.1",
    "tw-animate-css": "^1.5.0"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.3",
    "tailwindcss": "4.3.3",
    "typescript": "^5"
  }
}
</file>

<file path="app/dashboard/page.tsx">
import Link from "next/link";
import DashboardData from "@/features/dashboard/components/DashboardData";
import { logout } from "@/lib/auth";

const menuItems = [
  {
    href: "/dashboard/submissions",
    label: "ارسال آثار و مدارک",
    description:
      "بارگذاری شیت‌های پروژه، پلان‌ها و فایل‌های متریال در سامانه ارسال آثار.",
    tag: "سامانه ارسال",
  },
  {
    href: "/submissions/mysubmission",
    label: "آثار ارسالی من",
    description:
      "مشاهده فهرست آثار و فایل‌های ارسال‌شده به دبیرخانه مسابقه.",
    tag: "آرشیو آثار",
  },
  {
    href: "/",
    label: "مشاهده صفحه مسابقه",
    description:
      "اطلاعات کامل مسابقه، محورهای طراحی، مراحل و جوایز رویداد ۱۴۰۵.",
    tag: "صفحه عمومی",
  },
];

export default function DashboardPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <Link href="/" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              مسابقه طراحی نمای ایرانی{" "}
            </div>
            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[15px]">
              کلینیک فوق‌ تخصصی چشم دکتر آریایی‌ تبار
            </div>
          </Link>

          <form action={logout}>
            <button
              type="submit"
              className="border border-[#bd5736] px-4 py-2.5 text-xs text-[#bd5736] transition-colors hover:bg-[#bd5736] hover:text-white"
            >
              خروج
            </button>
          </form>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16">
        {/* <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
          پنل کاربری
        </p> */}

        <h1 className="font-serif text-3xl leading-[1.45] sm:text-4xl md:text-5xl">
          {/* پنل کاربری و
          <br /> */}
          <span className="text-[#0D5262]">اطلاعات شرکت کننده</span>
        </h1>

        {/* <p className="mt-6 max-w-md text-sm leading-8 text-[#55534d]">
          اطلاعات کاربری و اعضای تیم شما در ادامه آمده است. برای ارسال شیت‌ها،
          پلان‌ها و فایل‌های متریال به سامانه ارسال آثار بروید.
        </p> */}

        {/* USER & TEAM INFORMATION */}
        <div className="mt-10 border-t border-[#c9c6bb] pt-10 lg:mt-14">
          <DashboardData />
        </div>

        {/* MENU */}
        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#c9c6bb] pt-10 lg:mt-16">
          <h2 className="font-serif text-xl sm:text-2xl">منوی دسترسی سریع</h2>
        </div>

        <nav className="mt-6 border-t border-[#c9c6bb] lg:mt-8">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col gap-3 border-b border-[#c9c6bb] px-1 py-7 transition-colors hover:bg-[#eceade] sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#0D5262]">•</span>
                  <span className="font-serif text-xl transition-colors group-hover:text-[#0D5262] sm:text-2xl">
                    {item.label}
                  </span>
                </div>
                <p className="mt-2 pr-5 text-xs leading-6 text-[#66645d]">
                  {item.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-6 pr-5 sm:justify-end">
                <span className="text-[10px] tracking-wider text-[#77756e]">
                  {item.tag}
                </span>
                <span className="text-lg transition-transform group-hover:-translate-x-1">
                  ←
                </span>
              </div>
            </Link>
          ))}
        </nav>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span>رویداد ۱۴۰۵ © تمامی حقوق محفوظ است.</span>
      </footer>
    </main>
  );
}
</file>

<file path="app/register/page.tsx">
import Link from "next/link";
import RegistrationForm from "@/features/auth/components/RegisterationForm";

export default function RegisterPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <Link href="/" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              مسابقه طراحی نمای ایرانی{" "}
            </div>
            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[10px]">
              INTERNATIONAL ARCHITECTURE COMPETITION
            </div>
          </Link>

          <Link
            href="/"
            className="border border-[#c9c6bb] px-4 py-2.5 text-xs transition-colors hover:border-[#191916]"
          >
            بازگشت به صفحه اصلی →
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT GRID */}
      <section className="mx-auto grid w-full max-w-[1600px] grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-12">
        {/* Right Sidebar (RTL): Competition Info & Guidelines */}
        <aside className="min-w-0 px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16 lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
              سامانه ثبت‌ نام مسابقه طراحی نمای ایرانی
            </p>

            <h1 className="font-serif text-3xl leading-[1.45] sm:text-4xl md:text-5xl">
              ثبت‌نام و ایجاد
              <br />
              <span className="text-[#0D5262]">حساب شرکت‌کننده</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#55534d]">
              چه به صورت انفرادی و چه در قالب تیم در مسابقه شرکت کنید، ابتدا
              حساب کاربری شما در سامانه ایجاد می‌شود تا از طریق آن بتوانید مدارک
              و آثار نهایی خود را بارگذاری کنید.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#c9c6bb] pt-8 text-xs text-[#66645d]">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">ظرفیت تیم‌ها:</strong> هر
                  گروه می‌تواند حداکثر تا ۴ عضو معرفی کند.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">
                    ترکیب میان‌رشته‌ای:
                  </strong>{" "}
                  حضور اعضا از رشته‌های مختلف معماری، شهرسازی، سازه و طراحی آزاد
                  است.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D5262]" />
                <p className="leading-6">
                  <strong className="text-[#191916]">
                    مهلت نهایی ثبت‌نام:
                  </strong>{" "}
                  ۱۵ بهمن ۱۴۰۵
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Left Column (RTL): The TanStack Form Component */}
        <div className="min-w-0 border-t border-[#c9c6bb] px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16 lg:col-span-7 lg:border-r lg:border-t-0">
          <RegistrationForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span>مسابقه طراحی نمای ایرانی © تمامی حقوق محفوظ است.</span>
      </footer>
    </main>
  );
}
</file>

<file path="app/page.tsx">
import Image from "next/image";
import Link from "next/link";
import SiteVideoGallery from "@/components/SiteVideoGallery";

const stats = [
  {
    label: "موضوع مسابقه",
    value: "طراحی نمای کلینیک چشم",
  },
  {
    label: "موقعیت پروژه",
    value: "کرمانشاه",
  },
  {
    label: "نوع مسابقه",
    value: "طراحی نمای ایرانی",
  },
  {
    label: "برگزارکننده",
    value: "دانشگاه رازی",
  },
];

const topics = [
  {
    number: "۰۱",
    title: "هویت ایرانی در معماری",
    description:
      "بازآفرینی عناصر و مفاهیم معماری ایرانی در طراحی نمایی معاصر، با تأکید بر اصالت، خلاقیت و هویت بصری بنا.",
  },
  {
    number: "۰۲",
    title: "طراحی نمای کلینیک تخصصی",
    description:
      "ارائه راهکاری خلاقانه و متناسب با کاربری درمانی ساختمان، با توجه به زیبایی‌شناسی، عملکرد و کیفیت محیط شهری.",
  },
];

const competitionStages = [
  {
    number: "۰۱",
    title: "ثبت‌نام در مسابقه",
    description: "ایجاد حساب کاربری و ثبت اطلاعات شرکت‌کننده",
  },
  {
    number: "۰۲",
    title: "دریافت اسناد",
    description: "دریافت مدارک و اطلاعات موردنیاز طراحی",
  },
  {
    number: "۰۳",
    title: "طراحی و ارسال آثار",
    description: "تهیه طرح پیشنهادی و ارسال مدارک مسابقه",
  },
  {
    number: "۰۴",
    title: "داوری و اعلام نتایج",
    description: "بررسی آثار و معرفی طرح‌های برگزیده",
  },
];

const awards = [
  {
    rank: "رتبه اول",
    prize: "۲ میلیارد ریال",
    description: "جایزه نقدی به همراه عقد قرارداد نظارت",
  },
  {
    rank: "رتبه دوم",
    prize: "۵۰۰ میلیون ریال",
    description: "جایزه نقدی و لوح تقدیر",
  },
  {
    rank: "رتبه سوم",
    prize: "۳۰۰ میلیون ریال",
    description: "جایزه نقدی و لوح تقدیر",
  },
  {
    rank: "رتبه چهارم و پنجم",
    prize: "۵۰ میلیون ریال",
    description: "جایزه نقدی و لوح تقدیر",
  },
  {
    rank: "رتبه ششم تا دهم",
    prize: "لوح تقدیر",
    description: "تقدیر از طرح‌های برگزیده",
  },
];

export default function Home() {
  return (
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <a href="#" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              مسابقه طراحی نمای ایرانی
            </div>

            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[10px]">
              IRANIAN FACADE DESIGN COMPETITION
            </div>
          </a>

          <nav className="hidden min-w-0 items-center gap-8 text-xs font-medium md:flex">
            <a href="#brief" className="transition-colors hover:text-[#0D5262]">
              معرفی مسابقه
            </a>

            <a
              href="#topics"
              className="transition-colors hover:text-[#0D5262]"
            >
              محورهای طراحی
            </a>

            <a
              href="#site-videos"
              className="transition-colors hover:text-[#0D5262]"
            >
              ویدیوهای سایت
            </a>

            <a
              href="#awards"
              className="transition-colors hover:text-[#0D5262]"
            >
              جوایز مسابقه
            </a>

            <a
              href="#timeline"
              className="transition-colors hover:text-[#0D5262]"
            >
              مراحل شرکت
            </a>

            <Link
              href="/register"
              className="transition-colors hover:text-[#0D5262]"
            >
              ثبت‌نام
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/login"
              className="shrink-0 border border-[#191916] px-4 py-3 text-[10px] font-medium text-[#191916] transition-colors hover:bg-[#191916] hover:text-white sm:px-6"
            >
              ورود
            </Link>

            <Link
              href="/register"
              className="shrink-0 bg-[#0D5262] px-3 py-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#09424F] sm:px-4 sm:text-[11px] md:px-6"
            >
              ثبت‌نام در مسابقه
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="grid w-full grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-2">
        {/* Text */}
        <div className="flex min-w-0 flex-col justify-center px-5 py-12 sm:px-6 sm:py-14 md:px-12 md:py-20 lg:min-h-[590px]">
          <div className="mb-6 text-[11px] tracking-[0.1em] text-[#77756e]">
            مسابقه طراحی نمای ایرانی
          </div>

          <h1 className="max-w-[680px] font-serif text-4xl leading-[1.4] tracking-tight sm:text-5xl sm:leading-[1.35] md:text-6xl lg:text-[65px]">
            طراحی نمای
            <br />
            <span className="text-[#0D5262]">کلینیک فوق‌تخصصی</span>
            <br />
            و جراحی چشم
            <br />
            <span className="text-[#0D5262]">دکتر آریایی‌تبار</span>
          </h1>

          <p className="mt-7 max-w-[480px] text-sm leading-8 text-[#55534d] sm:text-[15px]">
            مسابقه طراحی نمای بزرگ‌ترین کلینیک فوق‌تخصصی چشم در غرب کشور؛ فرصتی
            برای ارائه ایده‌های خلاقانه با رویکرد بازآفرینی هویت ایرانی در
            معماری معاصر.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/register"
              className="bg-[#0D5262] px-5 py-4 text-xs font-medium text-white transition-colors hover:bg-[#09424F] sm:px-7"
            >
              ثبت‌نام و دریافت اسناد ←
            </Link>

            <a
              href="#brief"
              className="border border-[#c9c6bb] px-5 py-4 text-xs transition-colors hover:border-[#191916] sm:px-7"
            >
              آشنایی با مسابقه
            </a>
          </div>

          <p className="mt-7 text-[10px] leading-6 text-[#77756e]">
            کرمانشاه
            <span className="mx-2">•</span>
            دانشگاه رازی
            <span className="mx-2">•</span>
            گروه معماری
          </p>
        </div>

        {/* HERO IMAGE */}
        <div className="relative min-h-[300px] w-full min-w-0 overflow-hidden border-t border-[#c9c6bb] bg-[#dedbd2] sm:min-h-[400px] lg:min-h-[590px] lg:border-r lg:border-t-0">
          <Image
            src="/arch.webp"
            alt="مسابقه طراحی نمای ایرانی کلینیک فوق‌تخصصی چشم دکتر آریایی‌تبار در کرمانشاه"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* STATS */}
      <section className="grid w-full grid-cols-2 border-b border-[#c9c6bb] md:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={item.label}
            className={`min-w-0 px-4 py-5 sm:px-6 sm:py-6 md:px-8 ${
              index !== 0 ? "border-r border-[#c9c6bb]" : ""
            } ${index >= 2 ? "border-t border-[#c9c6bb] md:border-t-0" : ""}`}
          >
            <p className="text-[10px] text-[#77756e]">{item.label}</p>

            <p className="mt-2 break-words text-xs font-semibold sm:text-sm">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* BRIEF */}
      <section
        id="brief"
        className="grid w-full grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-2"
      >
        <div className="min-w-0 px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16">
          <p className="mb-6 text-[10px] tracking-wider text-[#77756e]">
            معرفی مسابقه
          </p>

          <h2 className="max-w-[600px] font-serif text-3xl leading-[1.6] sm:text-4xl md:text-5xl">
            بازآفرینی
            <br />
            <span className="text-[#0D5262]">هویت ایرانی</span>
            <br />
            در معماری معاصر
          </h2>

          <p className="mt-6 max-w-[490px] text-sm leading-8 text-[#66645d]">
            مسابقه طراحی نمای کلینیک فوق‌تخصصی و جراحی چشم دکتر آریایی‌تبار با
            هدف بهره‌گیری از ظرفیت‌های معماری ایرانی در طراحی یک بنای درمانی
            معاصر برگزار می‌شود.
            <br />
            <br />
            این رویداد فرصتی برای معماران و طراحان است تا با تلفیق هویت معماری
            ایرانی، خلاقیت و نیازهای عملکردی یک مجموعه درمانی، طرحی شاخص و
            متناسب با سیمای شهری ارائه کنند.
          </p>
        </div>

        {/* TOPICS */}
        <div
          id="topics"
          className="grid min-w-0 grid-cols-1 border-t border-[#c9c6bb] sm:grid-cols-2 lg:border-r lg:border-t-0"
        >
          {topics.map((topic, index) => (
            <div
              key={topic.number}
              className={`flex min-w-0 flex-col justify-between px-5 py-9 sm:px-6 sm:py-10 md:px-8 md:py-12 ${
                index === 1
                  ? "border-t border-[#c9c6bb] sm:border-r sm:border-t-0"
                  : ""
              }`}
            >
              <div>
                <span className="text-[11px] text-[#0D5262]">
                  {topic.number}
                </span>

                <h3 className="mt-5 font-serif text-2xl leading-relaxed">
                  {topic.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-[#66645d]">
                  {topic.description}
                </p>
              </div>

              {/* Architectural Diagram */}
              <div className="mt-8 flex h-20 items-center justify-center border-t border-[#dedbd2]">
                <div className="h-9 w-20 border border-[#0D5262]/40">
                  <div className="mr-5 mt-3 h-5 w-10 border-r border-t border-[#0D5262]/40" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SITE VIDEOS */}
      <SiteVideoGallery />

      {/* AWARDS */}
      <section
        id="awards"
        className="w-full border-b border-[#c9c6bb] px-5 py-12 sm:px-6 md:px-9 md:py-16"
      >
        <div className="mb-10">
          <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
            جوایز و تقدیرها
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
            جوایز
            <span className="text-[#0D5262]"> مسابقه</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#66645d]">
            آثار برتر این مسابقه پس از بررسی و داوری، مشمول جوایز نقدی و
            تقدیرهای اعلام‌شده از سوی برگزارکنندگان خواهند شد.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {awards.map((award, index) => (
            <div
              key={award.rank}
              className={`flex min-w-0 flex-col justify-between border p-6 transition-colors ${
                index === 0
                  ? "border-[#0D5262] bg-[#0D5262] text-white"
                  : "border-[#c9c6bb] bg-transparent text-[#191916] hover:border-[#0D5262]"
              }`}
            >
              <div>
                <p
                  className={`text-xs ${
                    index === 0 ? "text-white/75" : "text-[#77756e]"
                  }`}
                >
                  {award.rank}
                </p>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-relaxed">
                  {award.prize}
                </h3>
              </div>

              <p
                className={`mt-8 text-xs leading-7 ${
                  index === 0 ? "text-white/80" : "text-[#66645d]"
                }`}
              >
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPETITION STAGES */}
      <section
        id="timeline"
        className="w-full border-b border-[#c9c6bb] px-5 py-10 sm:px-6 sm:py-12 md:px-9 md:py-14"
      >
        <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
          مراحل شرکت در مسابقه
        </p>

        <h2 className="mb-10 font-serif text-3xl sm:text-4xl">
          از ثبت‌نام تا
          <span className="text-[#0D5262]"> اعلام نتایج</span>
        </h2>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-5">
          {competitionStages.map((item) => (
            <div key={item.number} className="relative min-w-0">
              <div className="mb-4 flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0D5262] text-[10px] font-semibold text-white">
                  {item.number}
                </span>

                <span className="min-w-0 text-xs font-semibold">
                  {item.title}
                </span>

                <div className="hidden h-px flex-1 bg-[#c9c6bb] lg:block" />
              </div>

              <p className="pr-10 text-xs leading-7 text-[#66645d]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[11px] leading-7 text-[#77756e]">
          برای اطلاع از جزئیات و دریافت اسناد مسابقه، به سامانه رسمی مسابقه
          مراجعه کنید.
        </p>
      </section>

      {/* ORGANIZERS */}
      <section className="grid w-full grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-2">
        <div className="px-5 py-10 sm:px-6 md:px-12 md:py-14">
          <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
            برگزارکنندگان
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl">
            دانشگاه رازی
            <br />
            <span className="text-[#0D5262]">گروه معماری</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-[#66645d]">
            مسابقه طراحی نمای ایرانی در کرمانشاه، با محوریت دانشگاه رازی و گروه
            معماری و با همکاری اتحادیه معماری، مرمت و شهرسازی برگزار می‌شود.
          </p>
        </div>

        <div className="flex flex-col justify-center border-t border-[#c9c6bb] px-5 py-10 sm:px-6 md:px-12 md:py-14 lg:border-r lg:border-t-0">
          <p className="mb-5 text-[10px] tracking-wider text-[#77756e]">
            اطلاعات و اسناد مسابقه
          </p>

          <h3 className="font-serif text-2xl sm:text-3xl">
            دریافت اطلاعات تکمیلی
          </h3>

          <p className="mt-4 text-sm leading-8 text-[#66645d]">
            برای مطالعه اطلاعات مسابقه و دسترسی به سامانه رسمی، از نشانی زیر
            استفاده کنید.
          </p>

          <a
            href="https://raziarch.ir"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="mt-6 w-fit border-b border-[#0D5262] pb-2 font-sans text-xl font-semibold text-[#0D5262] transition-colors hover:text-[#09424F]"
          >
            RaziArch.ir
          </a>
        </div>
      </section>

      {/* REGISTRATION CTA */}
      <section
        id="register"
        className="flex w-full flex-col items-start justify-between gap-8 border-b border-[#c9c6bb] px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:flex-row lg:items-center"
      >
        <div className="min-w-0">
          <p className="mb-4 text-[10px] tracking-wider text-[#77756e]">
            شرکت در مسابقه
          </p>

          <h2 className="font-serif text-3xl leading-relaxed sm:text-4xl md:text-5xl">
            ایده شما،
            <br className="sm:hidden" />
            <span className="text-[#0D5262]"> نمایی از هویت ایرانی</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-8 text-[#66645d]">
            در مسابقه طراحی نمای کلینیک فوق‌تخصصی چشم دکتر آریایی‌تبار شرکت کنید
            و ایده خود را برای تلفیق معماری ایرانی و طراحی معاصر ارائه دهید.
          </p>

          <p className="mt-3 text-xs leading-7 text-[#77756e]">
            امکان ثبت‌نام انفرادی و گروهی (تا سقف ۴ عضو) در سامانه فراهم است.
          </p>
        </div>

        <Link
          href="/register"
          className="shrink-0 bg-[#0D5262] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#09424F]"
        >
          ورود به صفحه ثبت‌نام ←
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="flex w-full flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span>مسابقه طراحی نمای ایرانی © تمامی حقوق محفوظ است.</span>

        <span>طراحی نمای کلینیک فوق‌تخصصی چشم دکتر آریایی‌تبار</span>
      </footer>
    </main>
  );
}
</file>

<file path="features/submissions/components/SubmissionForm.tsx">
"use client";

import React, { useState } from "react";
import { createSubmission } from "../api";
import {
  MAX_FILE_BYTES,
  MAX_TOTAL_BYTES,
  SUBMISSION_FIELDS,
  type SubmissionCreatedResponse,
  type SubmissionField,
  type SubmissionFiles,
} from "../types";

const FIELD_LABELS: Record<SubmissionField, string> = {
  sheets: "شیت‌های پروژه",
  plans: "پلان‌ها",
  materials: "فایل‌های متریال",
};

const FIELD_HINTS: Record<SubmissionField, string> = {
  sheets:
    "۱ تا ۲ فایل تصویری — JPG، PNG یا WebP — حداکثر ۵۰ مگابایت برای هر فایل",
  plans: "۱ فایل — PDF، PNG یا JPG — حداکثر ۵۰ مگابایت",
  materials: "۱ فایل — PDF، PNG یا JPG — حداکثر ۵۰ مگابایت",
};

const FIELD_ORDER: SubmissionField[] = ["sheets", "plans", "materials"];

const EMPTY_FILES: SubmissionFiles = {
  sheets: [],
  plans: [],
  materials: [],
};

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} مگابایت`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} کیلوبایت`;
}

function getExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex === -1) return "";
  return fileName.slice(dotIndex).toLowerCase();
}

function validateField(field: SubmissionField, files: File[]): string | null {
  const config = SUBMISSION_FIELDS[field];
  const label = FIELD_LABELS[field];

  if (files.length < config.min || files.length > config.max) {
    if (config.min === config.max) {
      return `${label}: باید دقیقاً ${config.min.toLocaleString("fa-IR")} فایل انتخاب شود.`;
    }
    return `${label}: تعداد فایل‌ها باید بین ${config.min} تا ${config.max} فایل باشد.`;
  }

  for (const file of files) {
    if (!file.name.trim()) {
      return `${label}: نام یکی از فایل‌ها نامعتبر است.`;
    }

    if (file.name.length > 255) {
      return `${label}: نام فایل «${file.name}» بیش از حد طولانی است.`;
    }

    if (file.size <= 0) {
      return `${label}: فایل «${file.name}» خالی است.`;
    }

    if (file.size > MAX_FILE_BYTES) {
      return `${label}: حجم فایل «${file.name}» بیشتر از ۵۰ مگابایت است.`;
    }

    const extension = getExtension(file.name);
    if (!config.extensions.includes(extension)) {
      const allowed = config.extensions
        .map((ext) => ext.replace(".", "").toUpperCase())
        .join("، ");
      return `${label}: فرمت فایل «${file.name}» مجاز نیست. فرمت‌های مجاز: ${allowed}`;
    }
  }

  return null;
}

export default function SubmissionForm() {
  const [files, setFiles] = useState<SubmissionFiles>(EMPTY_FILES);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<SubmissionField, string>>
  >({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionCreatedResponse | null>(null);

  const totalSize = FIELD_ORDER.reduce(
    (sum, field) => sum + files[field].reduce((s, file) => s + file.size, 0),
    0,
  );

  function handleFilesChange(
    field: SubmissionField,
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";

    const config = SUBMISSION_FIELDS[field];
    const nextSelected =
      config.max > 1 ? [...files[field], ...selected] : selected;

    setFiles((prev) => ({ ...prev, [field]: nextSelected }));
    setApiError(null);
    setFieldErrors((prev) => ({
      ...prev,
      [field]: validateField(field, nextSelected) ?? undefined,
    }));
  }

  function handleRemoveFile(field: SubmissionField, index: number) {
    const nextFiles = files[field].filter((_, i) => i !== index);
    setFiles((prev) => ({ ...prev, [field]: nextFiles }));
    setFieldErrors((prev) => ({
      ...prev,
      [field]: validateField(field, nextFiles) ?? undefined,
    }));
  }

  function validateAll(): boolean {
    const errors: Partial<Record<SubmissionField, string>> = {};
    let hasError = false;

    FIELD_ORDER.forEach((field) => {
      const error = validateField(field, files[field]);
      if (error) {
        errors[field] = error;
        hasError = true;
      }
    });

    setFieldErrors(errors);

    if (hasError) return false;

    if (totalSize > MAX_TOTAL_BYTES) {
      setApiError("حجم مجموع فایل‌ها نباید بیشتر از ۱۵۰ مگابایت باشد.");
      return false;
    }

    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError(null);

    if (!validateAll()) return;

    setIsSubmitting(true);

    try {
      const created = await createSubmission(files);
      setResult(created);
      setFiles(EMPTY_FILES);
      setFieldErrors({});
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="border border-[#c9c6bb] bg-[#faf9f5] p-6 sm:p-10">
        <div className="inline-block bg-[#0D5262] px-3 py-1 text-[10px] font-sans text-white">
          ارسال اثر تکمیل شد
        </div>

        <h3 className="mt-5 font-serif text-2xl sm:text-3xl">
          آثار شما با موفقیت ارسال شد
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#55534d]">
          شماره ارسال شما:{" "}
          <span className="font-sans font-semibold text-[#191916]">
            {result.submissionNumber.toLocaleString("fa-IR")}
          </span>
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#dedbd2] pt-6 sm:grid-cols-3">
          <div>
            <p className="text-[10px] text-[#77756e]">شیت‌های پروژه</p>
            <p className="mt-1 text-sm font-semibold">
              {result.sheetsCount.toLocaleString("fa-IR")} فایل
            </p>
          </div>
          <div>
            <p className="text-[10px] text-[#77756e]">پلان‌ها</p>
            <p className="mt-1 text-sm font-semibold">
              {result.plansCount.toLocaleString("fa-IR")} فایل
            </p>
          </div>
          <div>
            <p className="text-[10px] text-[#77756e]">فایل‌های متریال</p>
            <p className="mt-1 text-sm font-semibold">
              {result.materialsCount.toLocaleString("fa-IR")} فایل
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setResult(null);
            setApiError(null);
          }}
          className="mt-8 border border-[#191916] px-6 py-3 text-xs transition-colors hover:bg-[#191916] hover:text-white"
        >
          ارسال اثر جدید
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full min-w-0 space-y-10"
    >
      <div>
        <span className="text-[10px] tracking-wider text-[#77756e]">
          فایل‌های اثر
        </span>
        <p className="mt-2 text-xs leading-6 text-[#66645d]">
          هر سه بخش اجباری است. فایل‌ها را در دسته‌های مشخص‌شده بارگذاری کنید.
        </p>
      </div>

      <div className="space-y-6">
        {FIELD_ORDER.map((field) => {
          const config = SUBMISSION_FIELDS[field];
          const selectedFiles = files[field];
          const error = fieldErrors[field];

          return (
            <div
              key={field}
              className="border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor={field}
                    className="block text-sm font-semibold text-[#191916]"
                  >
                    {FIELD_LABELS[field]} *
                  </label>
                  <p className="mt-1.5 text-[11px] leading-6 text-[#77756e]">
                    {FIELD_HINTS[field]}
                  </p>
                </div>

                <span className="shrink-0 font-sans text-[11px] text-[#77756e]">
                  {selectedFiles.length.toLocaleString("fa-IR")} از{" "}
                  {config.max.toLocaleString("fa-IR")}
                </span>
              </div>

              <input
                id={field}
                name={field}
                type="file"
                multiple={config.max > 1}
                accept={config.accept}
                onChange={(event) => handleFilesChange(field, event)}
                className="mt-4 block w-full cursor-pointer border border-dashed border-[#aaa79c] bg-transparent px-3 py-3 text-xs text-[#55534d] file:mr-3 file:cursor-pointer file:border-0 file:bg-[#0D5262] file:px-4 file:py-2 file:text-[11px] file:font-semibold file:text-white hover:border-[#0D5262]"
              />

              {selectedFiles.length > 0 && (
                <ul className="mt-4 divide-y divide-[#dedbd2] border-t border-[#dedbd2]">
                  {selectedFiles.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className="flex min-w-0 items-center justify-between gap-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p
                          dir="ltr"
                          className="truncate text-left font-sans text-xs text-[#191916]"
                          title={file.name}
                        >
                          {file.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#77756e]">
                          {formatFileSize(file.size)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveFile(field, index)}
                        className="shrink-0 text-[11px] text-[#77756e] transition-colors hover:text-[#bd5736]"
                      >
                        حذف ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {error && (
                <p
                  role="alert"
                  className="mt-3 font-sans text-[11px] text-[#bd5736]"
                >
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#c9c6bb] pt-6 text-[11px] text-[#77756e]">
        <span>حجم کل فایل‌های انتخاب‌شده</span>
        <span className="font-sans" dir="ltr">
          {formatFileSize(totalSize)}
        </span>
      </div>

      {apiError && (
        <div
          role="alert"
          className="border border-[#bd5736] bg-[#bd5736]/10 px-4 py-3 text-xs leading-6 text-[#bd5736]"
        >
          {apiError}
        </div>
      )}

      <div className="border-t border-[#c9c6bb] pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-6 text-[#77756e]">
            حداکثر حجم کل فایل‌ها ۱۵۰ مگابایت و برای هر فایل ۵۰ مگابایت است.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="shrink-0 bg-[#0D5262] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#09424F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "در حال ارسال آثار..." : "ارسال آثار مسابقه ←"}
          </button>
        </div>
      </div>
    </form>
  );
}
</file>

<file path="features/auth/components/RegisterationForm.tsx">
"use client";

import React, { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { setAuthTokens } from "@/lib/auth";
import { API_BASE_URL } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface AuthResponse {
  token?: string;
  accessToken?: string;
  refreshToken?: string;
}

export type ParticipationType = "individual" | "team";

export interface TeamMember {
  firstName: string;
  lastName: string;
  email: string;
  university: string;
  fieldOfStudy: string;
  roleInTeam: string;
}

export interface RegistrationFormValues {
  participationType: ParticipationType;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalCode: string;
  email: string;
  password: string;
  university: string;
  fieldOfStudy: string;
  teamName: string;
  members: TeamMember[];
}

const MAX_TEAM_MEMBERS = 4;

const PERSIAN_NUMBERS = ["۰", "۱", "۲", "۳", "۴"];

const SUGGESTED_MAJORS = [
  "مهندسی معماری",
  "معماری داخلی",
  "معماری منظر",
  "شهرسازی",
  "طراحی صنعتی",
  "مهندسی عمران",
  "مرمت و احیای بناهای تاریخی",
];

function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

const emptyMember = (): TeamMember => ({
  firstName: "",
  lastName: "",
  email: "",
  university: "",
  fieldOfStudy: "",
  roleInTeam: "",
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const defaultValues: RegistrationFormValues = {
  participationType: "individual",
  firstName: "",
  lastName: "",
  phoneNumber: "",
  nationalCode: "",
  email: "",
  password: "",
  university: "",
  fieldOfStudy: "",
  teamName: "",
  members: [emptyMember()],
};

async function extractErrorMessage(response: Response): Promise<string> {
  const fallback = "خطایی در ثبت اطلاعات رخ داد. لطفاً دوباره تلاش کنید.";
  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (typeof data === "string" && data.trim()) return data;
      if (data?.errors && typeof data.errors === "object") {
        const firstError = Object.values(data.errors).flat()[0];
        if (typeof firstError === "string") return firstError;
      }
      if (typeof data?.title === "string") return data.title;
      if (typeof data?.message === "string") return data.message;
    } else {
      const text = await response.text();
      if (text.trim()) return text.replace(/^"|"$/g, "");
    }
  } catch {
    // Fall back to generic message if body cannot be parsed
  }
  return fallback;
}

async function registerUser(
  values: RegistrationFormValues,
): Promise<AuthResponse> {
  const isTeam = values.participationType === "team";
  const endpoint = isTeam
    ? `${API_BASE_URL}/api/auth/sign-up/team`
    : `${API_BASE_URL}/api/auth/sign-up`;

  const basePayload = {
    nationalCode: values.nationalCode.trim(),
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    phoneNumber: values.phoneNumber.trim(),
    email: values.email.trim().toLowerCase(),
    password: values.password,
    university: values.university.trim(),
    fieldOfStudy: values.fieldOfStudy.trim(),
  };

  const body = isTeam
    ? {
        ...basePayload,
        teamName: values.teamName.trim(),
        members: values.members.map((m) => ({
          firstName: m.firstName.trim(),
          lastName: m.lastName.trim(),
          email: m.email.trim().toLowerCase(),
          university: m.university.trim(),
          fieldOfStudy: m.fieldOfStudy.trim(),
          roleInTeam: m.roleInTeam.trim(),
        })),
      }
    : basePayload;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}

function FieldError({ errors }: { errors: unknown[] }) {
  const messages = errors.filter(Boolean).map(String);
  if (messages.length === 0) return null;
  return (
    <p role="alert" className="mt-2 text-[11px] font-sans text-[#B42318]">
      {messages[0]}
    </p>
  );
}

export default function RegistrationForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] =
    useState<RegistrationFormValues | null>(null);
  const router = useRouter();

  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      setApiError(null);

      try {
        const result = await registerUser(value); // Adjust the key to match your backend's exact JSON property
        const accessToken = result.accessToken ?? result.token;

        if (!accessToken) {
          throw new Error("توکن احراز هویت از سرور دریافت نشد.");
        }

        await setAuthTokens(accessToken, result.refreshToken);
        const cleanData =
          value.participationType === "team"
            ? value
            : {
                ...value,
                teamName: "",
                members: [],
              };

        router.push("/dashboard");
      } catch (err) {
        setApiError(
          err instanceof Error
            ? err.message
            : "خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.",
        );
      }
    },
  });

  if (submittedData) {
    return (
      <div className="border border-[#c9c6bb] bg-[#faf9f5] p-6 sm:p-10">
        <div className="inline-block bg-[#0D5262] px-3 py-1 text-[10px] font-sans text-white">
          ثبت‌نام تکمیل شد
        </div>
        <h3 className="mt-5 font-serif text-2xl sm:text-3xl">
          حساب کاربری شما با موفقیت ایجاد شد
        </h3>
        <p className="mt-3 text-sm leading-7 text-[#55534d]">
          {submittedData.firstName} {submittedData.lastName} عزیز، اطلاعات
          ثبت‌نام{" "}
          {submittedData.participationType === "team"
            ? `تیم «${submittedData.teamName}» (${submittedData.members.length} عضو)`
            : "انفرادی شما"}{" "}
          ثبت شد. لینک تأیید به ایمیل{" "}
          <span dir="ltr" className="font-sans font-semibold text-[#191916]">
            {submittedData.email}
          </span>{" "}
          ارسال خواهد شد.
        </p>

        <button
          type="button"
          onClick={() => {
            form.reset();
            setApiError(null);
            setSubmittedData(null);
          }}
          className="mt-8 border border-[#191916] px-6 py-3 text-xs transition-colors hover:bg-[#191916] hover:text-white"
        >
          ثبت‌نام جدید
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      noValidate
      className="w-full min-w-0 space-y-10"
    >
      {/* Autocomplete options for field of study */}
      <datalist id="majors-list">
        {SUGGESTED_MAJORS.map((major) => (
          <option key={major} value={major} />
        ))}
      </datalist>

      {/* PARTICIPATION MODE SELECTOR */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] tracking-wider text-[#77756e]">
            شیوه شرکت در مسابقه
          </span>
        </div>

        <form.Field name="participationType">
          {(field) => {
            const isTeam = field.state.value === "team";
            return (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => field.handleChange("individual")}
                  className={`flex flex-col items-start border p-4 text-right transition-all sm:p-5 ${
                    !isTeam
                      ? "border-[#0D5262] bg-[#0D5262] text-white"
                      : "border-[#c9c6bb] bg-transparent text-[#191916] hover:border-[#0D5262]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-serif text-lg">شرکت انفرادی</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        !isTeam ? "bg-white" : "border border-[#aaa79c]"
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2 text-xs leading-6 ${
                      !isTeam ? "text-[#dedbd2]" : "text-[#66645d]"
                    }`}
                  >
                    ایجاد حساب کاربری و ارسال اثر به صورت شخصی
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    field.handleChange("team");
                    if (form.getFieldValue("members").length === 0) {
                      form.setFieldValue("members", [emptyMember()]);
                    }
                  }}
                  className={`flex flex-col items-start border p-4 text-right transition-all sm:p-5 ${
                    isTeam
                      ? "border-[#0D5262] bg-[#0D5262] text-white"
                      : "border-[#c9c6bb] bg-transparent text-[#191916] hover:border-[#0D5262]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-serif text-lg">
                      شرکت تیمی (گروهی)
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isTeam ? "bg-white" : "border border-[#aaa79c]"
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2 text-xs leading-6 ${
                      isTeam ? "text-[#dedbd2]" : "text-[#66645d]"
                    }`}
                  >
                    ایجاد حساب سرگروه و ثبت مشخصات تیم (تا سقف ۴ عضو)
                  </span>
                </button>
              </div>
            );
          }}
        </form.Field>
      </div>

      {/* ACCOUNT / USER CREDENTIALS (REQUIRED FOR BOTH MODES) */}
      <div className="border-t border-[#c9c6bb] pt-8">
        <form.Subscribe selector={(state) => state.values.participationType}>
          {(participationType) => (
            <div className="mb-7">
              <span className="text-[10px] tracking-wider text-[#77756e]">
                اطلاعات حساب کاربری{" "}
                {participationType === "team" ? "(سرگروه)" : "(شرکت‌کننده)"}
              </span>
              <p className="mt-2 text-xs text-[#66645d]">
                {participationType === "team"
                  ? "این حساب کاربری برای مدیریت پنل تیم و ارسال آثار ایجاد می‌شود."
                  : "از این اطلاعات برای ورود به پنل کاربری و ارسال اثر استفاده خواهید کرد."}
              </p>
            </div>
          )}
        </form.Subscribe>

        <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2">
          {/* First Name */}
          <form.Field
            name="firstName"
            validators={{
              onBlur: ({ value }) =>
                !value.trim() ? "وارد کردن نام الزامی است." : undefined,
              onSubmit: ({ value }) =>
                !value.trim() ? "وارد کردن نام الزامی است." : undefined,
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  نام *
                </label>
                <input
                  id={field.name}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="مثال: سارا"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Last Name */}
          <form.Field
            name="lastName"
            validators={{
              onBlur: ({ value }) =>
                !value.trim()
                  ? "وارد کردن نام خانوادگی الزامی است."
                  : undefined,
              onSubmit: ({ value }) =>
                !value.trim()
                  ? "وارد کردن نام خانوادگی الزامی است."
                  : undefined,
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  نام خانوادگی *
                </label>
                <input
                  id={field.name}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="مثال: رادمنش"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Phone Number */}
          <form.Field
            name="phoneNumber"
            validators={{
              onBlur: ({ value }) => {
                if (!value.trim()) return "شماره موبایل الزامی است.";
                if (!/^09\d{9}$/.test(value))
                  return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
                return undefined;
              },
              onSubmit: ({ value }) => {
                if (!value.trim()) return "شماره موبایل الزامی است.";
                if (!/^09\d{9}$/.test(value))
                  return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  شماره موبایل *
                </label>
                <input
                  id={field.name}
                  type="tel"
                  inputMode="numeric"
                  maxLength={11}
                  dir="ltr"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(
                      toEnglishDigits(e.target.value).replace(/\D/g, ""),
                    )
                  }
                  placeholder="09123456789"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* National Code */}
          <form.Field
            name="nationalCode"
            validators={{
              onBlur: ({ value }) => {
                if (!value.trim()) return "کد ملی الزامی است.";
                if (!/^\d{10}$/.test(value)) return "کد ملی باید ۱۰ رقم باشد.";
                return undefined;
              },
              onSubmit: ({ value }) => {
                if (!value.trim()) return "کد ملی الزامی است.";
                if (!/^\d{10}$/.test(value)) return "کد ملی باید ۱۰ رقم باشد.";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  کد ملی *
                </label>
                <input
                  id={field.name}
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  dir="ltr"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(
                      toEnglishDigits(e.target.value).replace(/\D/g, ""),
                    )
                  }
                  placeholder="0012345678"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Email */}
          <form.Field
            name="email"
            validators={{
              onBlur: ({ value }) => {
                if (!value.trim()) return "آدرس ایمیل الزامی است.";
                if (!EMAIL_REGEX.test(value))
                  return "فرمت ایمیل وارد شده معتبر نیست.";
                return undefined;
              },
              onSubmit: ({ value }) => {
                if (!value.trim()) return "آدرس ایمیل الزامی است.";
                if (!EMAIL_REGEX.test(value))
                  return "فرمت ایمیل وارد شده معتبر نیست.";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  آدرس ایمیل *
                </label>
                <input
                  id={field.name}
                  type="email"
                  dir="ltr"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="architect@example.com"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Password */}
          <form.Field
            name="password"
            validators={{
              onBlur: ({ value }) => {
                if (!value) return "رمز عبور الزامی است.";
                if (value.length < 8)
                  return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
                return undefined;
              },
              onSubmit: ({ value }) => {
                if (!value) return "رمز عبور الزامی است.";
                if (value.length < 8)
                  return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  رمز عبور *
                </label>
                <div className="relative flex items-center border-b border-[#c9c6bb] focus-within:border-[#0D5262]">
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="shrink-0 pl-3 text-[11px] text-[#77756e] transition-colors hover:text-[#191916]"
                  >
                    {showPassword ? "پنهان" : "نمایش"}
                  </button>
                  <input
                    id={field.name}
                    type={showPassword ? "text" : "password"}
                    dir="ltr"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="حداقل ۸ کاراکتر"
                    className="block w-full bg-transparent py-3 text-left font-sans text-sm outline-none placeholder:text-right placeholder:font-serif placeholder:text-[#aaa79c]"
                  />
                </div>
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* University */}
          <form.Field
            name="university"
            validators={{
              onBlur: ({ value }) =>
                !value.trim() ? "وارد کردن نام دانشگاه الزامی است." : undefined,
              onSubmit: ({ value }) =>
                !value.trim() ? "وارد کردن نام دانشگاه الزامی است." : undefined,
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  دانشگاه *
                </label>
                <input
                  id={field.name}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="مثال: دانشگاه تهران"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Field of Study */}
          <form.Field
            name="fieldOfStudy"
            validators={{
              onBlur: ({ value }) =>
                !value.trim() ? "رشته تحصیلی الزامی است." : undefined,
              onSubmit: ({ value }) =>
                !value.trim() ? "رشته تحصیلی الزامی است." : undefined,
            }}
          >
            {(field) => (
              <div className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-[11px] text-[#77756e]"
                >
                  رشته تحصیلی *
                </label>
                <input
                  id={field.name}
                  type="text"
                  list="majors-list"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="مثال: مهندسی معماری"
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>
        </div>
      </div>

      {/* TEAM INFORMATION SECTION (SHOWN ONLY IN TEAM MODE) */}
      <form.Subscribe selector={(state) => state.values.participationType}>
        {(participationType) => {
          if (participationType !== "team") return null;

          return (
            <div className="space-y-8 border-t border-[#c9c6bb] pt-8">
              <div>
                <span className="text-[10px] tracking-wider text-[#77756e]">
                  مشخصات تیم و اعضا
                </span>
                <p className="mt-2 text-xs text-[#66645d]">
                  نام گروه و مشخصات اعضای تیم را وارد کنید. هر تیم می‌تواند
                  حداکثر شامل ۴ عضو باشد.
                </p>
              </div>

              {/* Team Name */}
              <form.Field
                name="teamName"
                validators={{
                  onBlur: ({ value, fieldApi }) => {
                    if (
                      fieldApi.form.getFieldValue("participationType") !==
                      "team"
                    )
                      return undefined;
                    return !value.trim()
                      ? "انتخاب نام تیم الزامی است."
                      : undefined;
                  },
                  onSubmit: ({ value, fieldApi }) => {
                    if (
                      fieldApi.form.getFieldValue("participationType") !==
                      "team"
                    )
                      return undefined;
                    return !value.trim()
                      ? "انتخاب نام تیم الزامی است."
                      : undefined;
                  },
                }}
              >
                {(field) => (
                  <div className="min-w-0">
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-[11px] text-[#77756e]"
                    >
                      نام تیم / استودیو *
                    </label>
                    <input
                      id={field.name}
                      type="text"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="مثال: استودیو فرم و فضا"
                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.Field>

              {/* Team Members Dynamic Array */}
              <form.Field name="members" mode="array">
                {(membersField) => {
                  const count = membersField.state.value.length;
                  const canAddMore = count < MAX_TEAM_MEMBERS;

                  return (
                    <div className="space-y-6">
                      {/* Capacity Header */}
                      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#ebe9e0] px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium">
                            اعضای تیم ({PERSIAN_NUMBERS[count]} از ۴ نفر)
                          </span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: MAX_TEAM_MEMBERS }).map(
                              (_, i) => (
                                <span
                                  key={i}
                                  className={`h-2 w-5 transition-colors ${
                                    i < count ? "bg-[#0D5262]" : "bg-[#c9c6bb]"
                                  }`}
                                />
                              ),
                            )}
                          </div>
                        </div>

                        {canAddMore && (
                          <button
                            type="button"
                            onClick={() =>
                              membersField.pushValue(emptyMember())
                            }
                            className="text-xs font-semibold text-[#0D5262] transition-colors hover:text-[#191916]"
                          >
                            + افزودن عضو جدید
                          </button>
                        )}
                      </div>

                      {/* Member Cards */}
                      <div className="space-y-5">
                        {membersField.state.value.map((_, index) => (
                          <div
                            key={index}
                            className="border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-6"
                          >
                            <div className="mb-5 flex items-center justify-between border-b border-[#dedbd2] pb-3">
                              <span className="text-xs font-semibold text-[#191916]">
                                عضو ۰{PERSIAN_NUMBERS[index + 1]}
                              </span>
                              {count > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    membersField.removeValue(index)
                                  }
                                  className="text-[11px] text-[#77756e] transition-colors hover:text-[#0D5262]"
                                >
                                  حذف عضو ×
                                </button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                              {/* Member First Name */}
                              <form.Field
                                name={`members[${index}].firstName`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام عضو الزامی است."
                                      : undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام عضو الزامی است."
                                      : undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div>
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      نام *
                                    </label>
                                    <input
                                      type="text"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="نام عضو"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>

                              {/* Member Last Name */}
                              <form.Field
                                name={`members[${index}].lastName`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام خانوادگی عضو الزامی است."
                                      : undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام خانوادگی عضو الزامی است."
                                      : undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div>
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      نام خانوادگی *
                                    </label>
                                    <input
                                      type="text"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="نام خانوادگی عضو"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>

                              {/* Member Email */}
                              <form.Field
                                name={`members[${index}].email`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    if (!value?.trim())
                                      return "ایمیل عضو الزامی است.";
                                    if (!EMAIL_REGEX.test(value))
                                      return "فرمت ایمیل معتبر نیست.";
                                    return undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    if (!value?.trim())
                                      return "ایمیل عضو الزامی است.";
                                    if (!EMAIL_REGEX.test(value))
                                      return "فرمت ایمیل معتبر نیست.";
                                    return undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div>
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      آدرس ایمیل *
                                    </label>
                                    <input
                                      type="email"
                                      dir="ltr"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="member@example.com"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>

                              {/* Member University */}
                              <form.Field
                                name={`members[${index}].university`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام دانشگاه الزامی است."
                                      : undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نام دانشگاه الزامی است."
                                      : undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div>
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      دانشگاه *
                                    </label>
                                    <input
                                      type="text"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="مثال: دانشگاه تهران"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>

                              {/* Member Field of Study */}
                              <form.Field
                                name={`members[${index}].fieldOfStudy`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "رشته تحصیلی الزامی است."
                                      : undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "رشته تحصیلی الزامی است."
                                      : undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div>
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      رشته تحصیلی *
                                    </label>
                                    <input
                                      type="text"
                                      list="majors-list"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="مثال: مهندسی معماری"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>

                              {/* Member Role in Team */}
                              <form.Field
                                name={`members[${index}].roleInTeam`}
                                validators={{
                                  onBlur: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نقش در تیم الزامی است."
                                      : undefined;
                                  },
                                  onSubmit: ({ value, fieldApi }) => {
                                    if (
                                      fieldApi.form.getFieldValue(
                                        "participationType",
                                      ) !== "team"
                                    )
                                      return undefined;
                                    return !value?.trim()
                                      ? "نقش در تیم الزامی است."
                                      : undefined;
                                  },
                                }}
                              >
                                {(subField) => (
                                  <div className="sm:col-span-2">
                                    <label className="mb-2 block text-[11px] text-[#77756e]">
                                      نقش در تیم *
                                    </label>
                                    <input
                                      type="text"
                                      value={subField.state.value}
                                      onBlur={subField.handleBlur}
                                      onChange={(e) =>
                                        subField.handleChange(e.target.value)
                                      }
                                      placeholder="مثال: طراح معمار، مدل‌ساز سه‌بعدی"
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#0D5262]"
                                    />
                                    <FieldError
                                      errors={subField.state.meta.errors}
                                    />
                                  </div>
                                )}
                              </form.Field>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Add Member Button */}
                      {canAddMore ? (
                        <button
                          type="button"
                          onClick={() => membersField.pushValue(emptyMember())}
                          className="w-full border border-dashed border-[#aaa79c] py-3.5 text-xs text-[#55534d] transition-colors hover:border-[#0D5262] hover:text-[#0D5262]"
                        >
                          + افزودن عضو دیگر (
                          {PERSIAN_NUMBERS[MAX_TEAM_MEMBERS - count]} ظرفیت
                          باقی‌مانده)
                        </button>
                      ) : (
                        <p className="text-[11px] text-[#77756e]">
                          ظرفیت اعضای تیم تکمیل شده است (حداکثر ۴ نفر).
                        </p>
                      )}
                    </div>
                  );
                }}
              </form.Field>
            </div>
          );
        }}
      </form.Subscribe>

      {/* API ERROR BANNER */}
      {apiError && (
        <div
          role="alert"
          className="border border-[#FDA29B] bg-[#FEF3F2] px-4 py-3 text-xs leading-6 text-[#B42318]"
        >
          {apiError}
        </div>
      )}

      {/* SUBMIT BAR */}
      <div className="border-t border-[#c9c6bb] pt-6">
        <form.Subscribe
          selector={(state) => ({
            isSubmitting: state.isSubmitting,
            participationType: state.values.participationType,
          })}
        >
          {({ isSubmitting, participationType }) => (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] leading-6 text-[#77756e]">
                با تکمیل این فرم، حساب کاربری شما در سامانه مسابقه ایجاد می‌شود.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="shrink-0 bg-[#0D5262] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#09424F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "در حال ثبت اطلاعات..."
                  : participationType === "team"
                    ? "ایجاد حساب و ثبت‌نام تیم ←"
                    : "ایجاد حساب و ثبت‌نام انفرادی ←"}
              </button>
            </div>
          )}
        </form.Subscribe>
      </div>

      {/* EXISTING ACCOUNT REDIRECT */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-[#c9c6bb] pt-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-[#191916]">
            قبلاً حساب کاربری ایجاد کرده‌اید؟
          </p>
          <p className="mt-1 text-[11px] text-[#77756e]">
            برای مدیریت پنل کاربری و ارسال آثار وارد حساب خود شوید.
          </p>
        </div>

        <Link
          href="/login"
          className="shrink-0 border border-[#191916] px-6 py-3 text-xs font-medium text-[#191916] transition-colors hover:bg-[#191916] hover:text-white"
        >
          ورود به حساب کاربری ←
        </Link>
      </div>
    </form>
  );
}
</file>

</files>
