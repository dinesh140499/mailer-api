export const EMAIL_STATUS = Object.freeze({
  PENDING: "pending",
  SENT: "sent",
  FAILED: "failed",
} as const);

export type EmailStatus = typeof EMAIL_STATUS[keyof typeof EMAIL_STATUS];
