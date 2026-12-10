import { env } from "./src/config/env.config.js";
import { transport } from "./src/config/mail.config.js";

const sendTestMail = async (): Promise<void> => {
    try {
        const info = await transport.sendMail({
            from: `"${env.SMTP_FROM_NAME}" <${env.SMTP_USER}>`,
            to: env.SMTP_USER,
            subject: "Mailer API - Test Email",
            text: "Congratulations! Your Mailer API is working.",
            html: `
                <h2>Mailer API Test</h2>
                <p>Congratulations!</p>
                <p>Your SMTP configuration is working successfully.</p>
            `
        });

        console.log("Email sent successfully");
        console.log("Message ID:", info.messageId);
        console.log("Accepted:", info.accepted);
        console.log("Rejected:", info.rejected);
        console.log("Response:", info.response);

    } catch (error) {
        console.error("Failed to send email:", error);
        process.exitCode = 1;
    }
};

sendTestMail();