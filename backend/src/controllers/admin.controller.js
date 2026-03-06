import { z } from "zod";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { prisma } from "../lib/prisma.js";

export const dashboard = asyncHandler(async (_req, res) => {
  const [users, products, orders, licenses] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.license.count()
  ]);

  res.json({ users, products, orders, licenses });
});

export const listOrders = asyncHandler(async (_req, res) => {
  const orders = await prisma.order.findMany({
    include: { product: true, user: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(orders);
});

export const listLicenses = asyncHandler(async (_req, res) => {
  const licenses = await prisma.license.findMany({
    include: { product: true, user: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(licenses);
});

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(5),
  priceCents: z.number().int().positive(),
  currency: z.string().default("eur"),
  type: z.string().default("license"),
  isActive: z.boolean().default(true),
  downloadUrl: z.string().nullable().optional()
});

export const createProduct = asyncHandler(async (req, res) => {
  const data = productSchema.parse(req.body);
  const product = await prisma.product.create({ data });
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const data = productSchema.partial().parse(req.body);
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data
  });
  res.json(product);
});

export const revokeLicense = asyncHandler(async (req, res) => {
  const license = await prisma.license.update({
    where: { id: req.params.id },
    data: { status: "REVOKED" }
  });
  res.json(license);
});
