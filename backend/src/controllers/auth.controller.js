import { z } from "zod";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { registerUser, loginUser, logoutUser, refreshSession, sanitizeUser } from "../services/auth.service.js";
import { setRefreshCookie, clearRefreshCookie } from "../utils/cookies.js";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const register = asyncHandler(async (req, res) => {
  const data = authSchema.parse(req.body);
  const session = await registerUser(data);
  setRefreshCookie(res, session.refreshToken);
  res.status(201).json({ user: session.user, accessToken: session.accessToken });
});

export const login = asyncHandler(async (req, res) => {
  const data = authSchema.parse(req.body);
  const session = await loginUser(data);
  setRefreshCookie(res, session.refreshToken);
  res.json({ user: session.user, accessToken: session.accessToken });
});

export const refresh = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  const session = await refreshSession(refreshToken);
  setRefreshCookie(res, session.refreshToken);
  res.json({ user: session.user, accessToken: session.accessToken });
});

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.cookies.refreshToken);
  clearRefreshCookie(res);
  res.json({ success: true });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});
