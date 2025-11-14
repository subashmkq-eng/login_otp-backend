import { Router } from 'express';
import { sendMail, verifyOTP } from '../controllers/sendmail';

const mailRouter = Router();

// POST /api/send-mail
mailRouter.post('/send-mail', sendMail);
mailRouter.post("/verify-otp", verifyOTP);

export default mailRouter;
