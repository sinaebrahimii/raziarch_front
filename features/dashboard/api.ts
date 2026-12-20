import { getAccessToken } from "@/lib/auth";
import type {
  CanSubmitResponse,
  UserProfileResponse,
  UserSubmissionResponse,
} from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5136";

async function extractErrorMessage(response: Response): Promise<string> {
  if (response.status === 401) {
    return "نشست شما منقضی شده است. لطفاً دوباره وارد حساب کاربری شوید.";
  }

  if (response.status === 404) {
    return "اطلاعات کاربری شما یافت نشد.";
  }

  const fallback = "خطایی در دریافت اطلاعات رخ داد. لطفاً دوباره تلاش کنید.";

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

async function authorizedGet<T>(path: string): Promise<T> {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("برای مشاهده این بخش ابتدا وارد حساب کاربری خود شوید.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
  }).catch(() => {
    throw new Error(
      "ارتباط با سرور برقرار نشد. لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.",
    );
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message);
  }

  return response.json();
}

export async function getCurrentUser(): Promise<UserProfileResponse> {
  return authorizedGet<UserProfileResponse>("/api/users/me");
}

export async function getCanSubmit(): Promise<CanSubmitResponse> {
  return authorizedGet<CanSubmitResponse>("/api/users/me/can-submit");
}

export async function getMySubmissions(): Promise<UserSubmissionResponse[]> {
  return authorizedGet<UserSubmissionResponse[]>("/api/submissions/me");
}
