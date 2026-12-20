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
