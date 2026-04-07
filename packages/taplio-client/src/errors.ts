export class TaplioError extends Error {
  constructor(message: string, public readonly code: string, public readonly details?: Record<string, unknown>) {
    super(message);
    this.name = "TaplioError";
  }
}

export const ErrorCodes = {
  EXPIRED_LOGIN: "expired_login",
  TWO_FA_INTERRUPTION: "two_fa_interruption",
  SELECTOR_DRIFT: "selector_drift",
  MODAL_INTERRUPTION: "modal_interruption",
  SCHEDULE_CONFIRMATION_MISMATCH: "schedule_confirmation_mismatch",
  MISSING_TAG_ASSIGNMENT: "missing_tag_assignment",
  QUEUE_READ_FAILURE: "queue_read_failure",
  NETWORK_SCHEMA_DRIFT: "network_schema_drift"
} as const;
