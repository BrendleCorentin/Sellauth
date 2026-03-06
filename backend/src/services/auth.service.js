import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { sha256 } from "../lib/crypto.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../lib/jwt.js";

export async function registerUser({ email, password }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw { status: 409, message: "Email déjà utilisé" };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, passwordHash }
  });

  return createSession(user);
}

export async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw { status: 401, message: "Identifiants invalides" };
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    throw { status: 401, message: "Identifiants invalides" };
  }

  return createSession(user);
}

export async function refreshSession(refreshToken) {
  if (!refreshToken) {
    throw { status: 401, message: "Refresh token manquant" };
  }

  const payload = verifyRefreshToken(refreshToken);
  const tokenHash = sha256(refreshToken);

  const stored = await prisma.refreshToken.findUnique({ where: { tokenHash } });
  if (!stored || stored.expiresAt < new Date()) {
    throw { status: 401, message: "Refresh token invalide" };
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user) {
    throw { status: 401, message: "Utilisateur introuvable" };
  }

  return createSession(user, stored.id);
}

export async function logoutUser(refreshToken) {
  if (!refreshToken) return;
  const tokenHash = sha256(refreshToken);
  await prisma.refreshToken.deleteMany({ where: { tokenHash } });
}

async function createSession(user, replaceTokenId = null) {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  const tokenHash = sha256(refreshToken);
  const expiresAt = new Date(Date.now() + Number(process.env.REFRESH_TOKEN_TTL_DAYS || 7) * 86400000);

  if (replaceTokenId) {
    await prisma.refreshToken.delete({ where: { id: replaceTokenId } });
  }

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt
    }
  });

  return {
    user: sanitizeUser(user),
    accessToken,
    refreshToken
  };
}

export function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
}
