import { z } from "zod";
export const credentials = z.object({
  email: z.string().trim().max(160).toLowerCase().pipe(z.email()),
  password: z
    .string()
    .min(8)
    .max(72)
    .refine((value) => Buffer.byteLength(value, "utf8") <= 72),
});

export function safeReturn(value) {
  try {
    const url = new URL(String(value), "https://local.invalid");
    if (
      url.pathname === "/cart" ||
      url.pathname === "/dashboard" ||
      url.pathname.startsWith("/dashboard/")
    )
      return url.pathname + url.search;
  } catch {}
  return "/dashboard";
}

export function pageNumber(value) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : 1;
}

export function searchPattern(query) {
  return (
    "%" +
    query
      .trim()
      .slice(0, 80)
      .replace(/[\\%_]/g, "\\$&") +
    "%"
  );
}
