import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { contactSchema } from "./contact";

// `trap` is a hidden field a person leaves empty; bots tend to fill it.
const submissionSchema = contactSchema.extend({ trap: z.string().max(200).default("") });

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => submissionSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, message });
    if (error) {
      console.error("contact submission not stored:", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // stored, not emailed

    await notifyOwner(
      {
        subject: "New message from your portfolio contact form",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });
