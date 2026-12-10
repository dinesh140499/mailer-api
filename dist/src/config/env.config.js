import "dotenv/config";
import { z } from "zod";
const envSchema = z.object({
    // Application Configuration
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),
    APP_NAME: z.string().min(1, "APP_NAME is required"),
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
    // Database Configuration
    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
    // SMTP Configuration
    SMTP_HOST: z.string().min(1, "Example: smtp.gmail.com"),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535),
    SMTP_SECURE: z.enum(["true", "false"]).transform((value) => value === "true"),
    SMTP_USER: z.string().email(),
    SMTP_PASS: z.string().min(1),
    SMTP_FROM_NAME: z.string().min(1),
});
export const env = Object.freeze(envSchema.parse(process.env));
