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
