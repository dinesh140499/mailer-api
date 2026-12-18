import mongoose from "mongoose";

import { connectDB } from "./src/config/database.config.js";
import { emailRepository } from "./src/modules/email/email/email.repository.js";

const testEmail = async (): Promise<void> => {
    try {
        await connectDB();

        const email = await emailRepository.create({
            from: "officialdinesh1499@gmail.com",
            to: "dinesh.kumar@thecodewyre.com",
            subject: "Test Email",
            html: "<h1>Hello World</h1>"
        });

        console.log("Email record created:", email);

        const record = await emailRepository.findById(
            email.id
        );

        console.log("Email record found:", record);

    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

testEmail();