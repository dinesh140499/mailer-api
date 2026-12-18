import { AppError } from "../../../utils/app-error.js";
import { SendEmailInput, SendEmailResult } from "./email.types.js";
import { emailRepository } from "./email.repository.js";
import { env } from "../../../config/env.config.js";
import { transport } from "../../../config/mail.config.js";
import { EMAIL_STATUS } from "../email.constants.js";

export const emailService = async (
  data: SendEmailInput,
): Promise<SendEmailResult> => {
  const { to, subject, html, text } = data;

  // Validate email content
  if (!text?.trim() && !html?.trim()) {
    throw new AppError("Email text or HTML content is required", 400);
  }

  // Create pending email record in MongoDB
  const email = await emailRepository.create({
    from: env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });

  let messageId: string;

  try {
    // Send email using Nodemailer
    const info = await transport.sendMail({
      from: { name: env.SMTP_FROM_NAME, address: env.SMTP_USER },
      to,
      subject,
      text,
      html,
    });

    messageId = info.messageId;
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown SMTP error";

    // Update failed email record
    await emailRepository.markAsFailed(email.id, errorMessage);

    throw new AppError("Failed to send email", 502);
  }

  // Update successful email record
  await emailRepository.markAsSent(email.id, messageId);

  // Return service response
  return {
    id: email.id,
    messageId,
    status: EMAIL_STATUS.SENT,
  };
};
