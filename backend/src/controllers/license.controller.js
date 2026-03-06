import { z } from "zod";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { prisma } from "../lib/prisma.js";
import { activateLicense, validateLicense } from "../services/license.service.js";

export const myLicenses = asyncHandler(async (req, res) => {
  const licenses = await prisma.license.findMany({
    where: { userId: req.user.id },
    include: { product: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(licenses);
});

const activateSchema = z.object({
  key: z.string().min(19),
  hwid: z.string().optional()
});

export const activate = asyncHandler(async (req, res) => {
  const data = activateSchema.parse(req.body);
  const license = await activateLicense(data);
  res.json({ success: true, license });
});

export const validate = asyncHandler(async (req, res) => {
  const data = activateSchema.parse(req.body);
  const result = await validateLicense(data);
  res.json(result);
});
