"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { setAuthTokens } from "@/lib/auth";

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

const API_BASE_URL = "http://localhost:5136";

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
