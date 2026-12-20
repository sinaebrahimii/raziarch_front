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
