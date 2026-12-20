import type { UserProfileResponse } from "../types";

interface DashboardViewProps {
  user: UserProfileResponse;
  canSubmit?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
});

const ROLE_LABELS: Record<string, string> = {
  leader: "سرگروه",
  owner: "سرگروه",
  captain: "سرگروه",
  member: "عضو تیم",
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return dateFormatter.format(date);
}

function formatRole(role: string): string {
  const key = role.trim().toLowerCase();
  return ROLE_LABELS[key] ?? role;
}

function InfoRow({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] tracking-wider text-[#77756e]">{label}</dt>
      <dd
        dir={ltr ? "ltr" : undefined}
        className={`mt-1.5 break-words text-sm text-[#191916] ${
          ltr ? "text-right font-sans" : ""
        }`}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

export default function DashboardView({ user, canSubmit }: DashboardViewProps) {
  const fullName = `${user.firstName} ${user.lastName}`.trim();
  const team = user.team;

  return (
    <div className="w-full min-w-0 space-y-12">
      {/* USER INFORMATION */}
      <section>
        {/* <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[10px] tracking-wider text-[#77756e]">
              اطلاعات کاربری
          </span>
          <span className="font-sans text-[10px] text-[#77756e]">
            شناسه کاربر: {user.id.toLocaleString("fa-IR")}
          </span>
        </div> */}

        <div className="mt-5 border border-[#c9c6bb] bg-[#faf9f5] p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dedbd2] pb-6">
            <div className="min-w-0">
              <p className="text-[10px] tracking-wider text-[#77756e]">
                شرکت‌کننده
              </p>
              <h2 className="mt-1.5 font-serif text-2xl leading-tight sm:text-3xl">
                {fullName || "—"}
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#66645d]">
                {user.university || "—"}
                <span className="mx-2 text-[#aaa79c]">/</span>
                {user.fieldOfStudy || "—"}
              </p>
            </div>

            {typeof canSubmit === "boolean" && (
              <span
                className={`shrink-0 border px-3 py-1.5 font-sans text-[10px] ${
                  canSubmit
                    ? "border-[#0D5262] bg-[#0D5262]/5 text-[#0D5262]"
                    : "border-[#bd5736] bg-[#bd5736]/10 text-[#bd5736]"
                }`}
              >
                {canSubmit ? "مجاز به ارسال اثر" : "سقف ارسال تکمیل شده"}
              </span>
            )}
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoRow label="کد ملی" value={user.nationalCode} ltr />
            <InfoRow label="شماره تماس" value={user.phoneNumber} ltr />
            <InfoRow label="ایمیل" value={user.email} ltr />
            <InfoRow label="دانشگاه" value={user.university} />
            <InfoRow label="رشته تحصیلی" value={user.fieldOfStudy} />
            <InfoRow label="تاریخ ثبت‌نام" value={formatDate(user.createdAt)} />
          </dl>
        </div>
      </section>

      {/* TEAM */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[10px] tracking-wider text-[#77756e]">تیم</span>
          {team && (
            <span className="font-sans text-[10px] text-[#77756e]">
              {team.members.length.toLocaleString("fa-IR")} عضو
            </span>
          )}
        </div>

        {team ? (
          <div className="mt-5 border border-[#c9c6bb] bg-[#faf9f5]">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#dedbd2] p-5 sm:p-8">
              <div className="min-w-0">
                <p className="text-[10px] tracking-wider text-[#77756e]">
                  نام تیم
                </p>
                <h2 className="mt-1.5 font-serif text-xl leading-tight sm:text-2xl">
                  {team.name}
                </h2>
              </div>
              <p className="font-sans text-[10px] text-[#77756e]">
                تشکیل تیم: {formatDate(team.createdAt)}
              </p>
            </div>

            <ul className="divide-y divide-[#dedbd2]">
              {team.members.map((member) => (
                <li
                  key={member.id}
                  className="flex flex-col gap-3 p-5 transition-colors hover:bg-[#eceade] sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-[#0D5262]">•</span>
                      <p className="text-sm font-semibold text-[#191916]">
                        {`${member.firstName} ${member.lastName}`.trim() || "—"}
                      </p>
                    </div>
                    <p className="mt-1.5 pr-5 text-[11px] leading-6 text-[#66645d]">
                      {member.university || "—"}
                      <span className="mx-2 text-[#aaa79c]">/</span>
                      {member.fieldOfStudy || "—"}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 pr-5 text-left font-sans text-[11px] text-[#77756e]"
                    >
                      {member.email}
                    </p>
                  </div>

                  <span className="shrink-0 self-start border border-[#c9c6bb] bg-transparent px-3 py-1.5 font-sans text-[10px] text-[#0D5262] sm:self-auto">
                    {formatRole(member.roleInTeam)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-5 border border-dashed border-[#aaa79c] px-5 py-10 text-center">
            <p className="text-sm leading-8 text-[#55534d]">شما تیم ندارید.</p>
          </div>
        )}
      </section>
    </div>
  );
}
