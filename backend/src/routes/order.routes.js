import { Router } from "express";
import { myOrders } from "../controllers/order.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/me", requireAuth, myOrders);

export default router;
