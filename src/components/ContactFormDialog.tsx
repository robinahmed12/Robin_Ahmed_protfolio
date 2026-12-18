"use client";

import { useRef, useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-sm border border-input bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground";

const labelClass = "text-sm font-medium text-foreground";

export default function ContactFormDialog({
  recipientEmail,
}: {
  recipientEmail: string;
}) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState("");
  const pending = useRef<AbortController | null>(null);

  function reset() {
    setValues({ name: "", email: "", subject: "", message: "" });
    setStatus("idle");
    setError("");
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      reset();
    } else {
      pending.current?.abort();
      pending.current = null;
    }
  }

  function update(field: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const request = new AbortController();
    pending.current = request;
    setStatus("sending");
    setError("");

    try {
      const body = new FormData();
      for (const [key, value] of Object.entries(values)) {
        body.append(key, value);
      }

      const res = await fetch("/api/contact", { method: "POST", body, signal: request.signal });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (request.signal.aborted) return;

      if (!res.ok) {
        setStatus("error");
        setError(
          data.error ?? "Could not send your message. Please try again later."
        );
        return;
      }

      setStatus("done");
    } catch {
      if (request.signal.aborted) return;
      setStatus("error");
      setError(
        "Network error. Please check your connection and try again, or email me directly."
      );
    } finally {
      if (pending.current === request) pending.current = null;
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button type="button" className="action action-primary">
            <Send aria-hidden="true" />
            Send a message
          </button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Send a message</DialogTitle>
          <DialogDescription>
            Your message goes to {recipientEmail}.
          </DialogDescription>
        </DialogHeader>

        {status === "done" ? (
          <>
            <div role="status" className="flex flex-col items-center gap-3 bg-muted py-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-brand">
                <Check className="size-6" />
              </span>
              <p className="text-sm font-medium">Message sent successfully!</p>
              <p className="max-w-[32ch] text-[13px] text-muted-foreground">
                Thanks for reaching out — I&apos;ll get back to you as soon as I
                can.
              </p>
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Close
              </DialogClose>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className={labelClass}>Your name</span>
                <input
                  className={inputClass}
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="John Doe"
                  required
                  minLength={2}
                />
              </label>
              <label className="grid gap-1.5">
                <span className={labelClass}>Your email</span>
                <input
                  className={inputClass}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </label>
            </div>
            <label className="grid gap-1.5">
              <span className={labelClass}>Subject</span>
              <input
                className={inputClass}
                name="subject"
                value={values.subject}
                onChange={(e) => update("subject", e.target.value)}
                placeholder="Job opportunity / project inquiry"
                required
                minLength={2}
              />
            </label>
            <label className="grid gap-1.5">
              <span className={labelClass}>Message</span>
              <textarea
                className={`${inputClass} min-h-32 resize-none`}
                name="message"
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                required
                minLength={10}
              />
            </label>

            {status === "error" && (
              <p role="alert" className="bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                {error}
              </p>
            )}

            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" && (
                  <Loader2 data-icon="inline-start" className="animate-spin" />
                )}
                {status === "sending" ? "Sending..." : "Send message"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
