import { Schema, model } from "mongoose";
import { EMAIL_STATUS } from "../email.constants.js";
const emailSchema = new Schema({
    from: {
        type: String,
        required: true,
        trim: true,
    },
    to: {
        type: String,
        required: true,
        trim: true,
    },
    subject: {
        type: String,
        required: true,
        trim: true,
    },
    text: {
        type: String,
    },
    html: {
        type: String,
    },
    status: {
        type: String,
        enum: Object.values(EMAIL_STATUS),
        default: EMAIL_STATUS.PENDING,
    },
    messageId: {
        type: String,
    },
    errorMessage: {
        type: String,
    },
    sentAt: {
        type: Date,
    },
}, {
    timestamps: true,
    versionKey: false,
});
export const EmailModel = model("Email", emailSchema);
