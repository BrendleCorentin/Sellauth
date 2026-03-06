import { Router } from "express";
import {
  createProduct,
  dashboard,
  listLicenses,
  listOrders,
  revokeLicense,
  updateProduct
} from "../controllers/admin.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireAdmin);

router.get("/dashboard", dashboard);
router.get("/orders", listOrders);
router.get("/licenses", listLicenses);
router.post("/products", createProduct);
router.patch("/products/:id", updateProduct);
router.post("/licenses/:id/revoke", revokeLicense);

export default router;
