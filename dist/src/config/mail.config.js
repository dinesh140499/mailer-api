import nodemailer from "nodemailer";
import { env } from "./env.config.js";
export const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    requireTLS: !env.SMTP_SECURE,
    auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS
    }
});
// export const verifySMTP= async (): Promise<void>=>{
//     await transport.verify()
//     console.log("SMTP connection verified successfully");
// }
