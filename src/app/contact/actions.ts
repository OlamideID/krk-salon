"use server";

import { z } from "zod";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  values?: Record<string, string>;
};

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v === "" || /^[+()\d\s.-]{7,}$/.test(v), "Please enter a valid phone number, or leave it empty."),
  message: z.string().trim().min(5, "Please write a short message.").max(4000),
});

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const raw = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    message: String(form.get("message") ?? ""),
  };

  // Honeypot ("Leave this empty" on the old form): bots fill it, people never see it.
  if (String(form.get("website") ?? "") !== "") {
    return { ok: true, message: "Thanks! We'll be in touch soon." };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[k] ??= issue.message;
    }
    return { ok: false, message: "Please check the highlighted fields.", errors, values: raw };
  }

  // TODO: connect an email provider (e.g. Resend or Postmark) so this reaches the salon's inbox.
  // Until then each submission is logged on the server.
  console.log("[contact] new message", { ...parsed.data, at: new Date().toISOString() });

  return { ok: true, message: "Thanks! Your message has been sent. We'll get back to you soon." };
}
