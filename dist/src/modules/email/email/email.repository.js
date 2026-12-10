import { EmailModel } from "./email.model.js";
import { EMAIL_STATUS } from "../email.constants.js";
export const emailRepository = {
    create(data) {
        return EmailModel.create(data);
    },
    findById(id) {
        return EmailModel.findById(id).exec();
    },
    markAsSent(id, messageId) {
        return EmailModel.findByIdAndUpdate(id, {
            $set: {
                status: EMAIL_STATUS.SENT,
                messageId,
                sentAt: new Date(),
            },
            $unset: {
                errorMessage: 1,
            },
        }, {
            new: true,
            runValidators: true,
        }).exec();
    },
    markAsFailed(id, errorMessage) {
        return EmailModel.findByIdAndUpdate(id, {
            $set: {
                status: EMAIL_STATUS.FAILED,
                errorMessage,
            },
        }, {
            new: true,
            runValidators: true
        }).exec();
    },
};
