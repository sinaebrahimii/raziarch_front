import Link from "next/link";
import type { UserSubmissionResponse } from "../types";

interface MySubmissionsViewProps {
  submissions: UserSubmissionResponse[];
  canSubmit?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
});

const CATEGORY_LABELS: Record<string, string> = {
  sheets: "شیت‌های پروژه",
  plans: "پلان‌ها",
  materials: "فایل‌های متریال",
};

function formatDate(value: string | null): string {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return dateFormatter.format(date);
}

function formatCategory(category: string): string {
  const key = category.trim().toLowerCase();
  return CATEGORY_LABELS[key] ?? category;
}

function SubmitButton() {
  return (
    <Link
      href="/dashboard/submissions"
      className="inline-block shrink-0 bg-[#0D5262] px-8 py-4 text-center text-xs font-semibold text-white transition-colors hover:bg-[#09424F]"
    >
      ارسال اثر جدید ←
    </Link>
  );
}

export default function MySubmissionsView({
  submissions,
  canSubmit,
}: MySubmissionsViewProps) {
  const hasSubmissions = submissions.length > 0;

  return (
    <div className="w-full min-w-0 space-y-10">
      {canSubmit === true && hasSubmissions && (
        <div className="flex flex-col gap-4 border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
          <p className="text-xs leading-6 text-[#55534d]">
            شما می‌توانید اثر جدیدی برای مسابقه ارسال کنید.
          </p>
          <SubmitButton />
        </div>
      )}

      {canSubmit === false && (
        <div className="border border-[#c9c6bb] bg-[#faf9f5] px-5 py-4 text-xs leading-6 text-[#66645d] sm:px-6">
          شما به سقف مجاز ارسال اثر رسیده‌اید.
        </div>
      )}

      {!hasSubmissions ? (
        <div className="border border-dashed border-[#aaa79c] px-5 py-14 text-center sm:py-20">
          <p className="font-serif text-xl leading-[1.6] text-[#191916] sm:text-2xl">
            هنوز هیچ اثری ارسال نکرده‌اید.
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-[#55534d]">
            اولین اثر خود را برای مسابقه ارسال کنید تا در این بخش نمایش داده شود.
          </p>

          {canSubmit === true && (
            <div className="mt-8 flex justify-center">
              <SubmitButton />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <article
              key={submission.submissionId}
              className="border border-[#c9c6bb] bg-[#faf9f5]"
            >
              <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-[10px] tracking-wider text-[#77756e]">
                    شماره اثر
                  </p>
                  <h2 className="mt-1.5 font-serif text-xl leading-tight sm:text-2xl">
                    {submission.submissionNumber.toLocaleString("fa-IR")}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="font-sans text-[10px] text-[#77756e]">
                    {submission.files.length.toLocaleString("fa-IR")} فایل
                  </p>
                  <p className="font-sans text-[10px] text-[#77756e]">
                    تاریخ ارسال: {formatDate(submission.submittedAt)}
                  </p>
                </div>
              </header>

              <div className="p-5 sm:p-6">
                <p className="text-[10px] tracking-wider text-[#77756e]">
                  فایل‌های ارسالی
                </p>

                {submission.files.length > 0 ? (
                  <ul className="mt-4 divide-y divide-[#dedbd2] border-t border-[#dedbd2]">
                    {submission.files.map((file, index) => (
                      <li
                        key={`${submission.submissionId}-${file.fileName}-${index}`}
                        className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                      >
                        <p
                          dir="ltr"
                          className="min-w-0 truncate text-left font-sans text-xs text-[#191916]"
                          title={file.fileName}
                        >
                          {file.fileName}
                        </p>

                        <span className="shrink-0 self-start border border-[#c9c6bb] px-3 py-1.5 font-sans text-[10px] text-[#0D5262] sm:self-auto">
                          {formatCategory(file.category)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 border-t border-[#dedbd2] pt-4 text-xs text-[#77756e]">
                    فایلی برای این اثر ثبت نشده است.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
