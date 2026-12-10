"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
require("dotenv/config");
var zod_1 = require("zod");
var envSchema = zod_1.z.object({
    // Application Configuration
    NODE_ENV: zod_1.z
        .enum(["development", "production", "test"])
        .default("development"),
    APP_NAME: zod_1.z.string().min(1, "APP_NAME is required"),
    PORT: zod_1.z.coerce.number().int().min(1).max(65535).default(5000),
    // Database Configuration
    MONGODB_URI: zod_1.z.string().min(1, "MONGODB_URI is required"),
    // SMTP Configuration
    SMTP_HOST: zod_1.z.string().min(1, "Example: smtp.gmail.com"),
    SMTP_PORT: zod_1.z.coerce.number().int().min(1).max(65535),
    SMTP_SECURE: zod_1.z.enum(["true", "false"]).transform(function (value) { return value === "true"; }),
    SMTP_USER: zod_1.z.string().email(),
    SMTP_PASS: zod_1.z.string().min(1),
    SMTP_FROM_NAME: zod_1.z.string().min(1),
});
exports.env = Object.freeze(envSchema.parse(process.env));
