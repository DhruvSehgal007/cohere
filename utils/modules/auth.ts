import { SignJWT, jwtVerify } from "jose";
import User from "../models/User";
import { connectDB } from "./db";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in .env.local");
}

const secret = new TextEncoder().encode(JWT_SECRET);

export async function createToken(payload: {
  id: string;
  role: string;
  email: string;
  sessionVersion: number;
}) {
  return await new SignJWT(payload)
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(secret);
}

export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"], requiredClaims: ["exp"] });
  const { id, role, email, sessionVersion = 0 } = payload;
  if (typeof id !== "string" || !/^[a-f0-9]{24}$/i.test(id) ||
    typeof role !== "string" || typeof email !== "string" ||
    typeof sessionVersion !== "number" || !Number.isSafeInteger(sessionVersion) || sessionVersion < 0) {
    throw new Error("Invalid session identity");
  }
  await connectDB();
  const user = await User.findById(id).select("role email sessionVersion").lean();
  if (!user || user.role !== role || user.email !== email || (user.sessionVersion ?? 0) !== sessionVersion) {
    throw new Error("Invalid session");
  }
  return { ...payload, id, role, email, sessionVersion };
}
