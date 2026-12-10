import { env } from "./src/config/env.config.js";
import { app } from "./src/app.js";
import { connectDB } from "./src/config/database.config.js";
// import { verifySMTP } from "./src/config/mail.config.js";

const PORT: number = Number(env.PORT || 5000);

const startServer = async (): Promise<void> => {
    try {
        // Connect to MongoDB
        await connectDB();

          // Verify SMTP Connection
        // await verifySMTP();


        // Start HTTP server
        const server = app.listen(env.PORT, () => {
            console.log(`${env.APP_NAME} is running`);
            console.log(`Environment: ${env.NODE_ENV}`);
            console.log(`URL: http://localhost:${env.PORT}`);
        });

        server.on("error", (error: Error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
};

startServer();
