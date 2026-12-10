"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transport = void 0;
var nodemailer_1 = require("nodemailer");
var env_config_js_1 = require("./env.config.js");
exports.transport = nodemailer_1.default.createTransport({
    host: env_config_js_1.env.SMTP_HOST,
    port: env_config_js_1.env.SMTP_PORT,
    secure: env_config_js_1.env.SMTP_SECURE,
    requireTLS: !env_config_js_1.env.SMTP_SECURE,
    auth: {
        user: env_config_js_1.env.SMTP_USER,
        pass: env_config_js_1.env.SMTP_PASS
    }
});
// export const verifySMTP= async (): Promise<void>=>{
//     await transport.verify()
//     console.log("SMTP connection verified successfully");
// }
