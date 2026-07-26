import { Router } from "express";
import authRouter from "./auth.route.js";
import orderRouter from "./order.route.js";

const router: Router = Router();

router.use('/auth', authRouter);
router.use('/order', orderRouter);

export default router;