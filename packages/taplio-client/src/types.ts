export type ExecutionMode = "network" | "dom";
export type TagStatus = "found" | "created" | "missing" | "not_requested";

export interface BaseResult {
  success: boolean;
  notes: string[];
  screenshotPaths: string[];
}

export interface SessionResult extends BaseResult {
  loginRequired: boolean;
  sessionStatus: "active" | "expired" | "unknown";
}

export interface QueueSlot {
  slotTime: string;
  isAvailable: boolean;
}

export interface ScheduledPostItem {
  id?: string;
  contentPreview?: string;
  scheduledFor?: string;
  status?: string;
  tag?: string;
}

export interface AnalyticsItem {
  id?: string;
  contentPreview?: string;
  publishedAt?: string;
  views: number;
  likes: number;
  comments: number;
  reposts: number;
}

export interface ListResponse<T> extends BaseResult {
  executionMode: ExecutionMode;
  items: T[];
}

export interface SaveDraftInput {
  content: string;
  tag?: string;
  dryRun?: boolean;
}

export interface SchedulePostInput {
  content: string;
  scheduledFor: string;
  timezone: string;
  tag?: string;
  dryRun?: boolean;
  confirmRequired?: boolean;
}

export interface ScheduleNextInput {
  content: string;
  tag: string;
  timezone: string;
  dryRun?: boolean;
  confirmRequired?: boolean;
}
