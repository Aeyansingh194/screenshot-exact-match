import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Container } from "@/components/common/Container";
import { isValidEmail } from "@/lib/validation";

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "success" };

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() === "") {
      setStatus({ kind: "error", message: "Please enter your email address." });
      return;
    }
    if (!isValidEmail(email)) {
      setStatus({ kind: "error", message: "That email address doesn't look right." });
      return;
    }
    // No mailing service is connected yet: this only confirms on screen.
    setStatus({ kind: "success" });
    setEmail("");
  };

  return (
    <section id="newsletter" className="scroll-mt-[var(--header-h)] bg-oxblood py-20 text-ivory sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
        <div>
          <p className="eyebrow text-gold">Newsletter</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium uppercase sm:text-6xl">
            Be part of the details.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-ivory/75">
            Discover new collections, selected releases and stories worth knowing.
          </p>
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="newsletter-email" className="eyebrow text-ivory/70">
            Email address
          </label>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-b border-ivory/50 pb-2 transition-colors focus-within:border-gold">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.kind !== "idle") setStatus({ kind: "idle" });
              }}
              placeholder="you@example.com"
              aria-invalid={status.kind === "error"}
              aria-describedby="newsletter-feedback"
              className="h-11 w-full bg-transparent text-base outline-hidden placeholder:text-ivory/40"
            />
            <button
              type="submit"
              className="eyebrow h-11 px-1 transition-colors duration-300 hover:text-gold"
            >
              Subscribe
            </button>
          </div>
          <p
            id="newsletter-feedback"
            role="status"
            className="mt-3 flex min-h-6 items-center gap-2 text-sm"
          >
            {status.kind === "error" ? <span className="text-gold">{status.message}</span> : null}
            {status.kind === "success" ? (
              <span className="fade-rise flex items-center gap-2">
                <Check className="size-4 text-gold" strokeWidth={1.5} /> Thank you. You're on the list.
              </span>
            ) : null}
          </p>
        </form>
      </Container>
    </section>
  );
}
