import express, { Request, Response, Application } from "express";
import helmet from "helmet";
const app: Application = express();
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import emailRoutes from "./routes/index.js";

// Global Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Email Routes
app.use("/api/v1", emailRoutes);

// Not Found Middleware
app.use(notFoundMiddleware);

// Global Error Handling Middleware
app.use(errorMiddleware);

export { app };
