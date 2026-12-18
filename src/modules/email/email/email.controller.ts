import { Request, Response, NextFunction } from "express";
import { emailService } from "./email.service.js";

export const sendEmail = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await emailService(req.body);

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
