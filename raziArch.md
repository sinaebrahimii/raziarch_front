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
