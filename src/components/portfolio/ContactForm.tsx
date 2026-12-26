import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

import { buttonPrimary } from "./styles";

type FieldName = keyof ContactInput;

const fieldClass =
  "h-12 rounded-xl border-input bg-card px-4 text-base shadow-none focus-visible:ring-3 focus-visible:ring-ring/30";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({
    mutationFn: (input: ContactInput & { trap: string }) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) formRef.current?.reset();
    },
  });
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);
  const saved = mutation.isSuccess && mutation.data.ok;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
    });
    if (!parsed.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "email" || field === "message") && !next[field]) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      mutation.reset();
      return;
    }
    setErrors({});
    const trap = form.get("website");
    mutation.mutate({ ...parsed.data, trap: typeof trap === "string" ? trap : "" });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="contact-name-error" className="text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="contact-email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={2000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClass} h-auto py-3`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={mutation.isPending} className={buttonPrimary}>
          {mutation.isPending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={failed ? "text-sm text-destructive" : "text-sm text-muted-foreground"}
        >
          {saved ? "Thank you — your message has been received." : null}
          {failed
            ? "Your message could not be sent. Please try again, or reach me on LinkedIn."
            : null}
        </p>
      </div>
    </form>
  );
}
