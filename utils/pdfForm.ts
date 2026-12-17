export function parsePdfForm(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const fields = input as Record<string, unknown>;
  function field(key: string, limit: number) {
    const value = fields[key];
    return typeof value === "string" && value.length <= limit ? value.trim() : "";
  }
  const name = field("name", 120);
  const organization = field("organization", 160);
  const email = field("email", 254);
  const mobile = field("mobile", 24);
  if (!/\p{L}/u.test(name) || !/[\p{L}\p{N}]/u.test(organization)) return null;
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) return null;
  if (!/^\+?\d{7,15}$/.test(mobile.replace(/[ ().-]/g, ""))) return null;
  return { name, organization, email, mobile };
}
