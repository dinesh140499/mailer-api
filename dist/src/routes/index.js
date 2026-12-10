import { Router } from "express";
import emailRoutes from "../modules/email/email.routes.js";
const router = Router();
// Health check
router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Mailer API is running",
    });
});
// Email Routes
router.use("/emails", emailRoutes);
export default router;
