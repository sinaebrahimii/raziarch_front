export type SubmissionField = "sheets" | "plans" | "materials";

export interface SubmissionFiles {
  sheets: File[];
  plans: File[];
  materials: File[];
}

export interface SubmissionCreatedResponse {
  submissionId: number;
  submissionNumber: number;
  submittedAt: string;
  sheetsCount: number;
  plansCount: number;
  materialsCount: number;
}

export interface SubmissionFieldConfig {
  min: number;
  max: number;
  extensions: string[];
  accept: string;
}

export const MAX_FILE_BYTES = 50 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 150 * 1024 * 1024;

export const SHEET_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
export const DOCUMENT_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg"];

export const SUBMISSION_FIELDS: Record<SubmissionField, SubmissionFieldConfig> = {
  sheets: {
    min: 1,
    max: 2,
    extensions: SHEET_EXTENSIONS,
    accept: ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
  },
  plans: {
    min: 1,
    max: 1,
    extensions: DOCUMENT_EXTENSIONS,
    accept: ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg",
  },
  materials: {
    min: 1,
    max: 1,
    extensions: DOCUMENT_EXTENSIONS,
    accept: ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg",
  },
};
