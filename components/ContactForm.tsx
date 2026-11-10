"use client";

import { buttonBase, buttonVariants } from "@/components/Button";
import type { ContactLabels } from "@/lib/site";

type ContactFormProps = {
  email: string;
  labels: Pick<ContactLabels, "formNote" | "name" | "subject" | "message" | "submit">;
};

const fieldClass =
  "mt-2 block w-full rounded-control border border-border bg-surface px-4 py-3 text-base text-text transition-colors hover:border-muted focus-visible:border-accent";

/** No backend: on submit this opens the visitor's email app with the message filled in. */
export function ContactForm({ email, labels }: ContactFormProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = name ? `${message}\n\n${name}` : message;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-[15px] font-medium">
          {labels.name}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="text-[15px] font-medium">
          {labels.subject}
        </label>
        <input id="contact-subject" name="subject" type="text" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-[15px] font-medium">
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          className={`${fieldClass} resize-y`}
        />
      </div>
      <p id="contact-note" className="text-sm text-muted">
        {labels.formNote}
      </p>
      <button
        type="submit"
        aria-describedby="contact-note"
        className={`${buttonBase} ${buttonVariants.primary} cursor-pointer`}
      >
        {labels.submit}
      </button>
    </form>
  );
}
