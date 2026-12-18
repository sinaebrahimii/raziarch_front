import Image from "next/image";
import Link from "next/link";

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
    <main
      dir="rtl"
      className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f4ef] font-serif text-[#191916]"
    >
      {/* HEADER */}
      <header className="w-full border-b border-[#c9c6bb]">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-5 md:px-9">
          <a href="#" className="min-w-0 shrink-0">
            <div className="font-serif text-xl tracking-tight sm:text-2xl md:text-3xl">
              رویداد ۱۴۰۵
            </div>
            <div className="mt-1 hidden text-[9px] tracking-[0.12em] text-[#77756e] sm:block md:text-[10px]">
              INTERNATIONAL ARCHITECTURE COMPETITION
            </div>
          </a>

          <nav className="hidden min-w-0 items-center gap-8 text-xs font-medium md:flex">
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
            <Link
              href="/register"
              className="transition-colors hover:text-[#bd5736]"
            >
              ثبت‌نام
            </Link>
          </nav>

          <div className="space-x-2.5">
            <Link
              href="/login"
              className="shrink-0 border border-[#191916] px-6 py-3 text-[10px] font-medium text-[#191916] transition-colors hover:bg-[#191916] hover:text-white"
            >
              ورود
            </Link>
            <Link
              href="/register"
              className="shrink-0  bg-[#bd5736] px-3 py-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#a4472b] sm:px-4 sm:text-[11px] md:px-6"
            >
              ثبت ‌نام در مسابقه
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="grid w-full grid-cols-1 border-b border-[#c9c6bb] lg:grid-cols-2">
        {/* Text */}
        <div className="flex min-w-0 flex-col justify-center px-5 py-12 sm:px-6 sm:py-14 md:px-12 md:py-20 lg:min-h-[590px]">
          <div className="mb-6 text-[11px] tracking-[0.1em] text-[#77756e]">
            ۰۱ // مسابقه معماری ۱۴۰۵
          </div>

          <h1 className="max-w-[680px] font-serif text-4xl leading-[1.4] tracking-tight sm:text-5xl sm:leading-[1.35] md:text-6xl lg:text-[76px]">
            معماری فراتر
            <br />
            از فرم؛
            <br />
            <span className="text-[#bd5736]">اندیشه، فضا</span>
            <br />و ساختار
          </h1>

          <p className="mt-7 max-w-[480px] text-sm leading-8 text-[#55534d] sm:text-[15px]">
            رویدادی بین‌المللی برای گردهمایی معماران و طراحان؛ فرصتی برای کشف
            ایده‌های نو، تجربه مرزهای تازه طراحی و ارائه راهکارهایی متفاوت برای
            معماری آینده.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/register"
              className="bg-[#191916] px-5 py-4 text-xs font-medium text-white transition-colors hover:bg-[#bd5736] sm:px-7"
            >
              ثبت‌نام و ارسال اثر ←
            </Link>
            <a
              href="#brief"
              className="border border-[#c9c6bb] px-5 py-4 text-xs transition-colors hover:border-[#191916] sm:px-7"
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

        {/* HERO IMAGE */}
        <div className="relative min-h-[300px] w-full min-w-0 overflow-hidden border-t border-[#c9c6bb] bg-[#dedbd2] sm:min-h-[400px] lg:min-h-[590px] lg:border-r lg:border-t-0">
          <Image
            src="/arch.webp"
            alt="تصویر معماری پروژه"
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
            ۰۲ // معرفی مسابقه
          </p>

          <h2 className="max-w-[600px] font-serif text-3xl leading-[1.6] sm:text-4xl md:text-5xl">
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
        className="w-full border-b border-[#c9c6bb] px-5 py-10 sm:px-6 sm:py-12 md:px-9 md:py-14"
      >
        <p className="mb-10 text-[10px] tracking-wider text-[#77756e]">
          ۰۳ // برنامه زمانی
        </p>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-5">
          {timeline.map((item) => (
            <div key={item.date} className="relative min-w-0">
              <div className="mb-4 flex min-w-0 items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#bd5736]" />
                <span className="min-w-0 text-xs font-semibold">
                  {item.date}
                </span>
                <div className="hidden h-px flex-1 bg-[#c9c6bb] lg:block" />
              </div>
              <p className="pr-5 text-xs text-[#66645d]">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REGISTRATION CTA BANNER */}
      <section
        id="register"
        className="flex w-full flex-col items-start justify-between gap-8 border-b border-[#c9c6bb] px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:flex-row lg:items-center"
      >
        <div className="min-w-0">
          <p className="mb-4 text-[10px] tracking-wider text-[#77756e]">
            ۰۴ // همراهی با رویداد
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
            آماده شرکت در مسابقه هستید؟
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-8 text-[#66645d]">
            ثبت‌نام به دو صورت انفرادی و گروهی (تا سقف ۴ عضو) امکان‌پذیر است.
            هم‌اکنون حساب کاربری خود را ایجاد کنید.
          </p>
        </div>

        <Link
          href="/register"
          className="shrink-0 bg-[#bd5736] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#a4472b]"
        >
          ورود به صفحه ثبت‌نام ←
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="flex w-full flex-col justify-between gap-4 px-5 py-7 font-sans text-[10px] font-medium text-[#77756e] sm:px-6 md:flex-row md:items-center md:px-9">
        <span>رویداد ۱۴۰۵ © تمامی حقوق محفوظ است.</span>
        <span>مسابقه بین‌المللی معماری و مهندسی</span>
      </footer>
    </main>
  );
}
