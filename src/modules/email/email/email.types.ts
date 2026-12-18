export interface SendEmailInput {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export interface SendEmailResult {
  id: string;
  messageId: string;
  status: "sent";
}
