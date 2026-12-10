import { AppError } from "../utils/app-error.js";
import { env } from "../config/env.config.js";
export const errorMiddleware = (error, req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message = error instanceof AppError ? error.message : "Internal Server Error";
    if (statusCode >= 500) {
        console.error(error);
    }
    res.status(statusCode).json({
        success: false,
        message,
        ...(env.NODE_ENV === "development" &&
            error instanceof Error && {
            stack: error.stack,
        }),
    });
};
