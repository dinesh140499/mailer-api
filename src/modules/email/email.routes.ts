import { Router } from "express";
import { sendEmail } from "./email/email.controller.js";

const router = Router();

router.post("/send", sendEmail);

export default router;
