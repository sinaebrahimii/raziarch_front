"use client";

import React, { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { setAuthTokens } from "@/lib/auth";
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

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

const API_BASE_URL = "http://localhost:5136";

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
    <p role="alert" className="mt-2 text-[11px] font-sans text-[#bd5736]">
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
        <div className="inline-block bg-[#bd5736] px-3 py-1 text-[10px] font-sans text-white">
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
            ۰۱ // شیوه شرکت در مسابقه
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
                      ? "border-[#191916] bg-[#191916] text-white"
                      : "border-[#c9c6bb] bg-transparent text-[#191916] hover:border-[#191916]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-serif text-lg">شرکت انفرادی</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        !isTeam ? "bg-[#bd5736]" : "border border-[#aaa79c]"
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
                      ? "border-[#191916] bg-[#191916] text-white"
                      : "border-[#c9c6bb] bg-transparent text-[#191916] hover:border-[#191916]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-serif text-lg">
                      شرکت تیمی (گروهی)
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isTeam ? "bg-[#bd5736]" : "border border-[#aaa79c]"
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
                ۰۲ // اطلاعات حساب کاربری{" "}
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                  ۰۳ // مشخصات تیم و اعضا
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
                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                    i < count ? "bg-[#bd5736]" : "bg-[#c9c6bb]"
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
                            className="text-xs font-semibold text-[#bd5736] transition-colors hover:text-[#191916]"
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
                                  className="text-[11px] text-[#77756e] transition-colors hover:text-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-left font-sans text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                                      className="block w-full border-b border-[#c9c6bb] bg-transparent py-2.5 text-sm outline-none transition-colors placeholder:text-[#aaa79c] focus:border-[#bd5736]"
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
                          className="w-full border border-dashed border-[#aaa79c] py-3.5 text-xs text-[#55534d] transition-colors hover:border-[#bd5736] hover:text-[#bd5736]"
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
          className="border border-[#bd5736] bg-[#bd5736]/10 px-4 py-3 text-xs leading-6 text-[#bd5736]"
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
                className="shrink-0 bg-[#bd5736] px-8 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#a4472b] disabled:cursor-not-allowed disabled:opacity-60"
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
