import { prisma } from "../lib/prisma.js";
import { generateLicenseKey, sha256 } from "../lib/crypto.js";

export async function createLicenseForOrder({ userId, productId }) {
  const rawKey = generateLicenseKey();
  const keyHash = sha256(rawKey);
  const maskedKey = `${rawKey.slice(0, 4)}-****-****-${rawKey.slice(-4)}`;

  await prisma.license.create({
    data: {
      userId,
      productId,
      keyHash,
      maskedKey,
      status: "ACTIVE"
    }
  });

  return rawKey;
}

export async function activateLicense({ key, hwid }) {
  const keyHash = sha256(key);
  const license = await prisma.license.findFirst({
    where: { keyHash },
    include: { product: true, user: true }
  });

  if (!license) {
    throw { status: 404, message: "Licence introuvable" };
  }

  if (license.status !== "ACTIVE") {
    throw { status: 400, message: "Licence inactive" };
  }

  if (license.hwid && license.hwid !== hwid) {
    throw { status: 409, message: "Licence liée à une autre machine" };
  }

  const updated = await prisma.license.update({
    where: { id: license.id },
    data: {
      hwid: license.hwid || hwid || null,
      activationCount: { increment: 1 }
    }
  });

  return updated;
}

export async function validateLicense({ key, hwid }) {
  const keyHash = sha256(key);
  const license = await prisma.license.findFirst({
    where: { keyHash },
    include: { product: true }
  });

  if (!license) return { valid: false };
  if (license.status !== "ACTIVE") return { valid: false };
  if (license.hwid && hwid && license.hwid !== hwid) return { valid: false };
  if (license.expiresAt && license.expiresAt < new Date()) return { valid: false };

  return {
    valid: true,
    product: {
      id: license.product.id,
      name: license.product.name
    }
  };
}
