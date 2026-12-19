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
              رویداد ۱۴۰۵
            </div>
            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[10px]">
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
              سامانه ارسال آثار // رویداد ۱۴۰۵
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
                  <strong className="text-[#191916]">شیت‌های پروژه:</strong>{" "}
                  ۱ تا ۲ فایل تصویری با فرمت JPG، PNG یا WebP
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
                  <strong className="text-[#191916]">
                    فایل‌های متریال:
                  </strong>{" "}
                  ۱ فایل با فرمت PDF، PNG یا JPG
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
        <span>مسابقه بین‌المللی معماری و مهندسی</span>
      </footer>
    </main>
  );
}
