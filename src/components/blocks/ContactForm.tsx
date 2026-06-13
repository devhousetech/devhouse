import { useState, type FormEvent } from "react"

const projectTypes = [
  { value: "", label: "Select a project type" },
  { value: "landing-page", label: "Landing Page" },
  { value: "standard-site", label: "Standard Site" },
  { value: "premium-build", label: "Premium Build" },
  { value: "capacity-retainer", label: "Capacity Retainer" },
  { value: "site-care", label: "White-Label Site Care" },
  { value: "not-sure", label: "Not sure yet" },
]

type Status = "idle" | "submitting" | "success" | "error"

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("submitting")

    const formData = new FormData(event.currentTarget)

    try {
      const response = await fetch("https://formspree.io/f/mrevobyo", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setStatus("success")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md border border-border bg-card p-8">
        <h3 className="font-display text-xl font-bold text-offwhite">
          Message sent.
        </h3>
        <p className="mt-2 text-sm text-silver leading-relaxed">
          We'll get back to you within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {status === "error" && (
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm text-silver-light">
            Something went wrong sending your message. Please try again, or
            email us directly.
          </p>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-medium text-silver-light"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="rounded-sm border border-border bg-card px-4 py-3 text-offwhite placeholder:text-muted focus:border-silver focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="agency"
            className="text-sm font-medium text-silver-light"
          >
            Agency name
          </label>
          <input
            id="agency"
            name="agency"
            type="text"
            required
            className="rounded-sm border border-border bg-card px-4 py-3 text-offwhite placeholder:text-muted focus:border-silver focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="text-sm font-medium text-silver-light"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="rounded-sm border border-border bg-card px-4 py-3 text-offwhite placeholder:text-muted focus:border-silver focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="projectType"
          className="text-sm font-medium text-silver-light"
        >
          Project type
        </label>
        <select
          id="projectType"
          name="projectType"
          required
          defaultValue=""
          className="rounded-sm border border-border bg-card px-4 py-3 text-offwhite focus:border-silver focus:outline-none appearance-none"
        >
          {projectTypes.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.value === ""}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="text-sm font-medium text-silver-light"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us a bit about what you're working on."
          className="rounded-sm border border-border bg-card px-4 py-3 text-offwhite placeholder:text-muted focus:border-silver focus:outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-sm border border-offwhite bg-offwhite px-6 py-3 font-body text-sm font-medium uppercase tracking-wide text-bg transition-colors duration-200 hover:bg-silver-light hover:border-silver-light disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  )
}
