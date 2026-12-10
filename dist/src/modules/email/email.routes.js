import { Router } from "express";
const router = Router();
router.post("/send", (req, res) => {
    res.status(501).json({
        success: false,
        message: "Email sending is not implemented yet",
    });
});
export default router;
