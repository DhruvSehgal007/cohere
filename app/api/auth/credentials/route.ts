import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import User from "@/utils/models/User";
import { verifyToken } from "@/utils/modules/auth";

function reply(message: string, status = 200) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

async function saveCredentials(request: NextRequest) {
  const creating = request.method === "POST";
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return reply("Please sign in as an admin.", 401);

  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return reply("Send the credentials as JSON.", 415);
  }
  const body = await request.json().catch(() => null);
  const { currentPassword, email, password, username = "" } = body ?? {};
  if (typeof currentPassword !== "string" || !currentPassword ||
    typeof email !== "string" || typeof password !== "string" || typeof username !== "string") {
    return reply("Enter your current password and the credentials you want to change.", 400);
  }

  const nextEmail = email.trim().toLowerCase();
  const nextUsername = username.trim().toLowerCase();
  if (creating && (!nextEmail || !nextUsername || !password)) {
    return reply("Enter an email, username, and password for the new admin.", 400);
  }
  if (nextEmail && (nextEmail.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(nextEmail))) {
    return reply("Enter a valid sign-in email address.", 400);
  }
  if (password && (password.trim().length < 8 || bcrypt.truncates(password))) {
    return reply("Use at least 8 characters and at most 72 bytes for the new password.", 400);
  }
  if (!creating && (!nextEmail || nextEmail === admin.email) && !password && !nextUsername) {
    return reply("Enter a new username, email, or password.", 400);
  }

  try {
    const version = admin.sessionVersion;
    const filter = {
      _id: admin.id,
      role: "admin" as const,
      email: admin.email,
      ...(version === 0
        ? { $or: [{ sessionVersion: 0 }, { sessionVersion: { $exists: false } }] }
        : { sessionVersion: version }),
    };
    const user = await User.findOne(filter).select("password").lean();
    if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
      return reply("The current password is incorrect or your session has expired.", 403);
    }

    await User.init();
    if (creating) {
      await User.create({
        name: nextUsername,
        username: nextUsername,
        email: nextEmail,
        password: await bcrypt.hash(password, 10),
        role: "admin",
      });
      return reply("Admin account created.", 201);
    }

    const update = {
      ...(nextEmail ? { email: nextEmail } : {}),
      ...(nextUsername ? { username: nextUsername } : {}),
      ...(password ? { password: await bcrypt.hash(password, 10) } : {}),
    };
    const result = await User.updateOne({ ...filter, password: user.password }, {
      $set: update,
      $inc: { sessionVersion: 1 },
    });
    if (!result.matchedCount) return reply("Your account changed. Sign in again and retry.", 409);

    const response = reply("Credentials updated. Sign in again with your updated details.");
    response.cookies.delete("cohere_token");
    return response;
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return reply("That username or email address is already in use.", 409);
    }
    return reply("Unable to update credentials right now. Try again.", 500);
  }
}

export const PATCH = saveCredentials;
export const POST = saveCredentials;
