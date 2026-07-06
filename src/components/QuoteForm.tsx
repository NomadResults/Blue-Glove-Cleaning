"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      details: (form.elements.namedItem("details") as HTMLTextAreaElement).value,
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid max-w-xl gap-4">
      <input
        type="text"
        name="name"
        placeholder="Full name"
        required
        className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          required
          className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
        />
      </div>
      <textarea
        name="details"
        rows={4}
        placeholder="What do you need cleaned?"
        className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Request Quote"}
      </button>
      {status === "success" && (
        <p className="text-sm text-green-700 dark:text-green-500">
          Thanks! We&apos;ll be in touch within 24 hours.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-700 dark:text-red-500">
          Something went wrong. Please call us at (217) 520-8340.
        </p>
      )}
    </form>
  );
}
