"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, TOKEN, matches } from "./access";

export async function unlock(_prev: { error: boolean }, form: FormData): Promise<{ error: boolean }> {
  if (!matches(String(form.get("password") ?? ""))) return { error: true };
  (await cookies()).set(COOKIE, TOKEN, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/parlour-magic", maxAge: 60 * 60 * 24 * 60 });
  redirect("/parlour-magic");
}
