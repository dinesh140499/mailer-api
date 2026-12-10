import { EmailModel, Email } from "./email.model.js";
import { EMAIL_STATUS } from "../email.constants.js";

type CreateEmailInput = Pick<
  Email,
  "from" | "to" | "subject" | "text" | "html"
>;

export const emailRepository = {
  create(data: CreateEmailInput) {
    return EmailModel.create(data);
  },
  findById(id: string) {
    return EmailModel.findById(id).exec();
  },
  markAsSent(id: string, messageId: string) {
    return EmailModel.findByIdAndUpdate(
      id,
      {
        $set: {
          status: EMAIL_STATUS.SENT,
          messageId,
          sentAt: new Date(),
        },
        $unset: {
          errorMessage: 1,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    ).exec();
  },
  markAsFailed(id: string, errorMessage: string) {
    return EmailModel.findByIdAndUpdate(id, {
      $set: {
        status: EMAIL_STATUS.FAILED,
        errorMessage,
      },
    },{
        new:true,
        runValidators: true
    }).exec();
  },
};
