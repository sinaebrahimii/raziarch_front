import { getAccessToken } from "@/lib/auth";
import type {
  SubmissionCreatedResponse,
  SubmissionField,
  SubmissionFiles,
} from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5136";

async function extractErrorMessage(response: Response): Promise<string> {
  if (response.status === 401) {
    return "نشست شما منقضی شده است. لطفاً دوباره وارد حساب کاربری شوید.";
  }

  const fallback = "خطایی در ارسال آثار رخ داد. لطفاً دوباره تلاش کنید.";

  try {
    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const data = await response.json();
      if (typeof data === "string" && data.trim()) return data;
      if (typeof data?.message === "string" && data.message.trim()) {
        return data.message;
      }
      if (typeof data?.detail === "string" && data.detail.trim()) {
        return data.detail;
      }
      if (typeof data?.title === "string" && data.title.trim()) {
        return data.title;
      }
    } else {
      const text = await response.text();
      if (text.trim()) return text.replace(/^"|"$/g, "");
    }
  } catch {
    // Fall back to generic message if body cannot be parsed
  }

  return fallback;
}

export async function createSubmission(
  files: SubmissionFiles,
): Promise<SubmissionCreatedResponse> {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("برای ارسال آثار ابتدا وارد حساب کاربری خود شوید.");
  }

  const formData = new FormData();

  (["sheets", "plans", "materials"] as SubmissionField[]).forEach((field) => {
    files[field].forEach((file) => {
      formData.append(field, file, file.name);
    });
  });

  const response = await fetch(`${API_BASE_URL}/api/submissions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}
