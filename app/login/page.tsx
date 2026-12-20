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
