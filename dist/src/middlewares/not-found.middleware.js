import { AppError } from "../utils/app-error.js";
export const notFoundMiddleware = (req, res, next) => {
    next(new AppError(`Route ${req.method} ${req.path} not found`, 404));
};
