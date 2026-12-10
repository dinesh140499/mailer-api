import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

export const notFoundMiddleware=(req:Request, res:Response, next:NextFunction):void=>{
    next(new AppError(`Route ${req.method} ${req.path} not found`,404))
}