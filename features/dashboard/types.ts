export interface UserTeamMemberResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  university: string;
  fieldOfStudy: string;
  roleInTeam: string;
}

export interface UserTeamResponse {
  id: number;
  name: string;
  createdAt: string;
  members: UserTeamMemberResponse[];
}

export interface UserProfileResponse {
  id: number;
  nationalCode: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  university: string;
  fieldOfStudy: string;
  createdAt: string;
  team: UserTeamResponse | null;
}

export interface CanSubmitResponse {
  canSubmit: boolean;
}

export interface SubmissionFileResponse {
  fileName: string;
  category: string;
}

export interface UserSubmissionResponse {
  submissionId: number;
  submissionNumber: number;
  submittedAt: string | null;
  files: SubmissionFileResponse[];
}
