import { prisma } from "../lib/prisma.js";
import { verifyAccessToken } from "../lib/jwt.js";

export async function requireAuth(req, _res, next) {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      return next({ status: 401, message: "Authentification requise" });
    }

    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });

    if (!user) {
      return next({ status: 401, message: "Utilisateur introuvable" });
    }

    req.user = user;
    next();
  } catch {
    next({ status: 401, message: "Token invalide" });
  }
}

export function requireAdmin(req, _res, next) {
  if (req.user?.role !== "ADMIN") {
    return next({ status: 403, message: "Accès admin requis" });
  }
  next();
}
