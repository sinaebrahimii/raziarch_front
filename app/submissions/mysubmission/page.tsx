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
