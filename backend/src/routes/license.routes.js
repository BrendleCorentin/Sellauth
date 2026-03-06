import { Router } from "express";
import { activate, myLicenses, validate } from "../controllers/license.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/me", requireAuth, myLicenses);
router.post("/activate", activate);
router.post("/validate", validate);

export default router;
