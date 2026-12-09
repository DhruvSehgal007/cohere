import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/utils/modules/auth";

export async function requireAdmin() {
  const token = (await cookies()).get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") redirect("/login");
}
