import { Pencil } from "lucide-react"
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import {
  EMAIL_RE,
  composeMessage,
  findCorrection,
  formatPhone,
  isConfirm,
  phoneDigits,
  splitName,
} from "../lib/intake.mjs"

// The contact form as a scripted conversation. The server renders the plain
// form (what visitors without JavaScript get, unchanged); once this island
// loads it swaps to the chat. Both live in the same <form>, so the honeypot,
// the Turnstile token and the /api/contact payload are the same either way.

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id: string) => void
      remove: (id: string) => void
      getResponse: (id: string) => string | undefined
    }
    motownTurnstileReady?: () => void
    motownJourneyFields?: () => Record<string, string>
    va?: (...args: unknown[]) => void
  }
}

type Key = "email" | "name" | "service" | "today" | "instead" | "timing" | "phone"
type Step = Key | "lastName" | "review" | "pick" | "sending" | "done" | "error"
type Answers = {
  email?: string
  firstName?: string
  lastName?: string
  service?: string
  today?: string
  instead?: string
  timing?: string
  phone?: string // "" means skipped
}
type Entry = { id: number; from: "bot" | "me"; text: string; chips?: string[]; picked?: string | string[] | null; review?: boolean }

const ORDER: Key[] = ["email", "name", "service", "today", "instead", "timing", "phone"]
const LABELS: Record<Key, string> = {
  email: "Email",
  name: "Name",
  service: "Help with",
  today: "How it works today",
  instead: "What you want instead",
  timing: "Timing",
  phone: "Phone",
}
const SERVICES = ["Software", "AI", "Website", "Mobile app", "Automation", "Consulting", "Not sure yet"]
const TIMINGS = ["As soon as possible", "Next 1 to 3 months", "Later this year", "Just exploring"]
const NOT_SURE = "Not sure yet"
const CONFIRM = "Looks good ✓"
const EDIT = "Make an edit"
// What to say when Send is pressed with the input empty.
const BLANK: Partial<Record<string, string>> = {
  service: "Pick at least one, or type your own.",
  timing: "Pick one, or type your own.",
  phone: "Type a number, or pick Skip.",
  review: "Pick Looks good to send, or Make an edit.",
  pick: "Pick the answer you want to change.",
}

type Question = { ask: string; placeholder: string; chips?: string[]; long?: boolean; type?: string; autoComplete?: string }
const Q: Record<Exclude<Step, "sending" | "done" | "error">, Question> = {
  email: { ask: "What's the best email for you?", placeholder: "you@company.com", type: "email", autoComplete: "email" },
  name: { ask: "What should we call you?", placeholder: "First and last name", autoComplete: "name" },
  lastName: { ask: "And your last name?", placeholder: "Last name", autoComplete: "family-name" },
  service: { ask: "What do you need help with? Pick any that fit.", placeholder: "Pick any or type", chips: SERVICES },
  today: { ask: "How does it work today?", placeholder: "Orders come in by email and get retyped into a spreadsheet.", long: true },
  instead: { ask: "What do you want it to do instead?", placeholder: "One place to track them, with alerts when stock runs low.", long: true },
  timing: { ask: "When do you need it?", placeholder: "Pick one or type", chips: TIMINGS },
  phone: { ask: "Best phone number? This one is optional.", placeholder: "(555) 123-4567", chips: ["Skip"], type: "tel", autoComplete: "tel-national" },
  review: { ask: "This is what we'll send. Check it over.", placeholder: 'Type "ok" to send', chips: [CONFIRM, EDIT] },
  pick: { ask: "What would you like to change?", placeholder: "Pick one", chips: ORDER.map((k) => LABELS[k]) },
}

const STORE = "motown-intake"

const isAnswered = (a: Answers, k: Key) =>
  k === "name" ? !!(a.firstName && a.lastName) : k === "phone" ? a.phone !== undefined : !!a[k]

const nextStep = (a: Answers): Step => {
  if (a.firstName && !a.lastName) return "lastName"
  return ORDER.find((k) => !isAnswered(a, k)) ?? "review"
}

const valueOf = (a: Answers, k: Key) =>
  k === "name" ? [a.firstName, a.lastName].filter(Boolean).join(" ") : k === "phone" ? a.phone || "Skipped" : (a[k] ?? "")

// Shared with the rest of the site's forms.
const labelClass = "block font-mono text-[11px] uppercase tracking-eyebrow text-ink-muted mb-2"
const inputClass =
  "w-full bg-transparent border-0 border-b border-ink/30 py-3 text-ink placeholder:text-ink-muted/50 focus:outline-hidden focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)] transition-colors"
const buttonClass =
  "group inline-flex items-center justify-center gap-3 bg-ink text-paper font-mono text-xs md:text-sm uppercase tracking-[0.15em] px-6 py-5 border-2 border-ink hover:bg-paper hover:text-ink transition-[color,background-color,border-color,opacity] duration-200 ease-out disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
const chipClass =
  "font-mono text-[11px] md:text-xs uppercase tracking-[0.12em] border border-ink px-3 py-2 transition-[color,background-color,opacity] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
const monoLabel = "font-mono text-[11px] uppercase tracking-eyebrow text-ink-muted"

export function ContactIntake({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const [hydrated, setHydrated] = useState(false)
  const [answers, setAnswers] = useState<Answers>({})
  const [log, setLog] = useState<Entry[]>([])
  const [step, setStep] = useState<Step>("email")
  const [draft, setDraft] = useState("")
  const [typing, setTyping] = useState(false)
  const [openError, setOpenError] = useState("")
  const [sendError, setSendError] = useState("")
  // Shown under the composer when Send is pressed with nothing to send.
  const [blankError, setBlankError] = useState("")
  // Service chips toggle; Continue (or Enter) sends them as one answer.
  const [picks, setPicks] = useState<string[]>([])

  const formRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  // Uncontrolled, so an email typed before the island loads survives hydration.
  const emailRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const retryRef = useRef<HTMLButtonElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)
  const turnstileRef = useRef<HTMLDivElement>(null)
  const turnstileId = useRef<string | undefined>(undefined)
  const tokenWaiters = useRef<(() => void)[]>([])
  const timer = useRef(0)
  const nextId = useRef(1)

  const started = log.length > 0
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // Mount: restore saved progress, then load Turnstile into the chat's form.
  useEffect(() => {
    setHydrated(true)
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null")
      if (saved?.log?.length) {
        setAnswers(saved.answers ?? {})
        setLog(saved.log)
        nextId.current = Math.max(0, ...saved.log.map((e: Entry) => e.id)) + 1
        setStep(saved.step === "sending" || saved.step === "error" ? "review" : saved.step)
      }
    } catch {}

    // Rendered explicitly: ClientRouter brings this page back without
    // reloading Cloudflare's script, which only loads once.
    const render = () => {
      if (!turnstileRef.current?.isConnected || !window.turnstile) return
      turnstileId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        appearance: "interaction-only",
        theme: "light",
        size: "flexible",
        callback: () => tokenWaiters.current.splice(0).forEach((f) => f()),
      })
    }
    if (window.turnstile) render()
    else {
      window.motownTurnstileReady = render
      if (!document.querySelector("script[data-turnstile-api]")) {
        const s = document.createElement("script")
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=motownTurnstileReady"
        s.async = true
        s.dataset.turnstileApi = ""
        document.head.append(s)
      }
    }
    return () => {
      window.clearTimeout(timer.current)
      if (turnstileId.current !== undefined) window.turnstile?.remove(turnstileId.current)
    }
  }, [turnstileSiteKey])

  // Save progress so a reload keeps the answers. Cleared once it has sent.
  useEffect(() => {
    if (!hydrated) return
    if (step === "done") sessionStorage.removeItem(STORE)
    else if (started) sessionStorage.setItem(STORE, JSON.stringify({ answers, log, step }))
  }, [hydrated, answers, log, step, started])

  const focusInput = () => inputRef.current?.focus({ preventScroll: true })

  // New messages scroll the chat window, never the page. The result card is
  // tall, so it scrolls to its top instead (next effect).
  useEffect(() => {
    const el = scrollRef.current
    if (!el || step === "done") return
    el.scrollTo({ top: el.scrollHeight, behavior: reduced() ? "auto" : "smooth" })
  }, [log.length, typing, step])

  // After a send: focus the result (or the retry button) once it is drawn,
  // and scroll the window to the top of that card.
  useEffect(() => {
    const card = step === "done" ? resultRef.current : step === "error" ? errorRef.current : null
    if (!card) return
    ;(step === "done" ? card : retryRef.current)?.focus({ preventScroll: true })
    scrollRef.current?.scrollTo({ top: card.offsetTop - 24, behavior: reduced() ? "auto" : "smooth" })
  }, [step])

  const push = (from: Entry["from"], text: string, extra: Partial<Entry> = {}) =>
    setLog((l) => [...l, { id: nextId.current++, from, text, ...extra }])

  // Close the open chip row: the picked chip stays dark, the rest fade.
  const closeChips = (picked: Entry["picked"]) =>
    setLog((l) => {
      const i = l.findLastIndex((e) => e.chips && e.picked === undefined)
      if (i < 0) return l
      const copy = l.slice()
      copy[i] = { ...copy[i], picked }
      return copy
    })

  // Ask a question: a short typing pause, then the message. No pause under
  // reduced motion.
  const ask = (s: Exclude<Step, "sending" | "done" | "error">, prefix = "") => {
    const q = Q[s]
    const text = prefix + q.ask
    setBlankError("")
    const show = () => {
      push("bot", text, { chips: q.chips, review: s === "review" })
      setTyping(false)
      setStep(s)
      requestAnimationFrame(focusInput)
    }
    window.clearTimeout(timer.current)
    setStep(s)
    if (reduced()) return show()
    setTyping(true)
    timer.current = window.setTimeout(show, Math.min(900, 350 + text.length * 12))
  }

  const advance = (a: Answers, prefix = "") => {
    setAnswers(a)
    const s = nextStep(a)
    ask(s as Exclude<Step, "sending" | "done" | "error">, prefix)
  }

  const edit = (k: Key) => {
    if (typing || step === "sending" || step === "done") return
    closeChips(null)
    setSendError("")
    setDraft(k === "phone" ? (answers.phone ?? "") : k === "service" || k === "timing" ? "" : valueOf(answers, k))
    if (k === "service") setPicks(SERVICES.filter((c) => answers.service?.split(", ").includes(c)))
    ask(k)
  }

  const handle = (raw: string) => {
    const text = raw.trim()
    if (typing || step === "sending" || step === "done") return
    if (!text && !(step === "service" && picks.length)) {
      if (!started) setOpenError("Enter your email to start.")
      else {
        setBlankError(BLANK[step] ?? "Type an answer first.")
        inputRef.current?.focus()
      }
      return
    }
    setDraft("")
    setBlankError("")

    // Opening state: just the email.
    if (!started) {
      if (!EMAIL_RE.test(text)) {
        setOpenError("That email doesn't look right. Check it and try again.")
        return
      }
      setOpenError("")
      push("me", text)
      // Center the chat window once; from here on only the window scrolls.
      requestAnimationFrame(() => boxRef.current?.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }))
      return advance({ ...answers, email: text })
    }

    const chips = Q[step as keyof typeof Q]?.chips ?? []
    const chip = chips.find((c) => c.toLowerCase() === text.toLowerCase().replace(/\s*✓$/, "") || c.toLowerCase() === text.toLowerCase())
    // Service: the toggled chips plus anything typed, as one answer.
    if (step === "service" && !(text && findCorrection(text, step))) {
      const all = [...new Set([...picks, ...(text ? [chip ?? text] : [])])]
      push("me", all.join(", "))
      closeChips(all)
      setPicks([])
      return advance({ ...answers, service: all.join(", ") })
    }

    push("me", text)
    closeChips(chip ?? null)

    const fix = findCorrection(text, step)
    if (fix) {
      const updated = { ...answers, ...fix }
      setAnswers(updated)
      const what = fix.email ? `your email to ${fix.email}` : `your phone to ${fix.phone}`
      return ask(step === "pick" ? "pick" : (step as Exclude<Step, "sending" | "done" | "error">), `Updated ${what}. `)
    }

    switch (step) {
      case "email":
        if (!EMAIL_RE.test(text)) return ask("email", "That email doesn't look right. ")
        return advance({ ...answers, email: text }, "Updated. ")
      case "name": {
        const { first, last } = splitName(text)
        const a = { ...answers, firstName: first, lastName: last }
        return advance(a, last ? `Thanks, ${first}. ` : "")
      }
      case "lastName":
        return advance({ ...answers, lastName: text }, `Thanks, ${answers.firstName}. `)
      case "timing":
        return advance({ ...answers, [step]: chip ?? text })
      case "today":
      case "instead":
        return advance({ ...answers, [step]: text })
      case "phone": {
        if (/^skip$/i.test(text)) return advance({ ...answers, phone: "" })
        const digits = phoneDigits(text)
        if (!digits) return ask("phone", "That doesn't look like a 10-digit US number. ")
        return advance({ ...answers, phone: formatPhone(digits) })
      }
      case "review":
        if (isConfirm(text)) return void submit()
        if (/edit|change|fix/i.test(text)) return ask("pick")
        return ask("review", 'Type "ok" to send it, or tap a pencil to change an answer. ')
      case "pick": {
        const k = ORDER.find((key) => LABELS[key].toLowerCase() === text.toLowerCase())
        if (k) return edit(k)
        return ask("pick", "Tap one of these. ")
      }
    }
  }

  // Turnstile usually has its token long before the visitor confirms. If not,
  // wait for it (a challenge may be showing), but never forever: the server
  // gives a clear message when the token is missing.
  const waitForToken = () => {
    const ts = window.turnstile
    const id = turnstileId.current
    if (!ts || id === undefined || ts.getResponse(id)) return Promise.resolve()
    return new Promise<void>((resolve) => {
      tokenWaiters.current.push(resolve)
      window.setTimeout(resolve, 10000)
    })
  }

  const submit = async () => {
    const form = formRef.current
    if (!form) return
    setStep("sending")
    setSendError("")
    const genericError = "Something went wrong. Please try again."

    try {
      await waitForToken()
      // botcheck and cf-turnstile-response come from the form itself.
      const formData = new FormData(form)
      formData.set("firstName", answers.firstName ?? "")
      formData.set("lastName", answers.lastName ?? "")
      formData.set("email", answers.email ?? "")
      formData.set("phone", answers.phone ?? "")
      formData.set("message", composeMessage(answers))
      // How the visitor got here (recorded by BaseLayout); shows up as extra
      // fields in the inquiry email.
      const journey = window.motownJourneyFields?.() ?? {}
      for (const [k, v] of Object.entries(journey)) formData.append(k, v)
      // The same ID goes in the email and the analytics event, so a lead
      // judged qualified can be traced back to where it came from.
      const lead = crypto.randomUUID().slice(0, 8)
      formData.append("Lead ID", lead)

      const response = await fetch("/api/contact", { method: "POST", body: formData })
      const result = await response.json().catch(() => ({}))

      if (response.ok && result.success) {
        const ref = journey["Referrer"]?.startsWith("http") ? new URL(journey["Referrer"]).hostname : "direct"
        const source = journey["Campaign"] && journey["Campaign"] !== "(none)" ? journey["Campaign"] : ref
        window.va?.("event", { name: "Inquiry", data: { lead, source: source.slice(0, 255) } })
        setStep("done")
      } else {
        window.va?.("event", { name: "Inquiry failed", data: { status: response.status } })
        setSendError(result.message ?? genericError)
        setStep("error")
      }
    } catch {
      window.va?.("event", { name: "Inquiry failed", data: { status: "network" } })
      setSendError(genericError)
      setStep("error")
    } finally {
      // Tokens are single-use: get a fresh one for the next attempt.
      if (turnstileId.current !== undefined) window.turnstile?.reset(turnstileId.current)
    }
  }

  const onSubmit = (e: FormEvent) => {
    if (!hydrated) return // let the plain form post
    e.preventDefault()
    handle(started ? draft : (emailRef.current?.value ?? ""))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      handle(draft)
    }
  }

  // "Not sure yet" stands alone: picking it clears the rest, and the reverse.
  // First pick: bring the Continue row into the window.
  useEffect(() => {
    if (step !== "service" || picks.length !== 1) return
    const el = scrollRef.current
    el?.scrollTo({ top: el.scrollHeight, behavior: reduced() ? "auto" : "smooth" })
  }, [picks.length, step])

  const toggle = (c: string) => {
    setBlankError("")
    setPicks((p) => (p.includes(c) ? p.filter((x) => x !== c) : c === NOT_SURE ? [c] : [...p.filter((x) => x !== NOT_SURE), c]))
  }

  const answeredCount = ORDER.filter((k) => isAnswered(answers, k)).length
  const reviewing = step === "review" || step === "pick" || step === "sending" || step === "error"
  const current = Q[step as keyof typeof Q]
  const lastChipsId = [...log].reverse().find((e) => e.chips && e.picked === undefined)?.id
  const lastReviewId = [...log].reverse().find((e) => e.review)?.id

  const reviewRows = (withEdit: boolean) => (
    <dl className="border-t border-ink">
      {ORDER.map((k) => (
        <div key={k} className="flex flex-wrap sm:flex-nowrap items-start gap-x-4 gap-y-1 py-3 border-b border-ink/20 last:border-ink">
          <dt className={`${monoLabel} w-full sm:w-40 shrink-0 sm:pt-1`}>{LABELS[k]}</dt>
          <dd className="flex-1 min-w-0 [overflow-wrap:anywhere] whitespace-pre-wrap">{valueOf(answers, k)}</dd>
          {withEdit && (
            <button
              type="button"
              onClick={() => edit(k)}
              className="shrink-0 p-1 -m-1 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
              aria-label={`Edit ${LABELS[k]}`}
            >
              <Pencil size={14} aria-hidden />
            </button>
          )}
        </div>
      ))}
    </dl>
  )

  return (
    <form
      ref={formRef}
      action="/api/contact"
      method="POST"
      noValidate
      onSubmit={onSubmit}
      data-contact-form
      className="intake"
    >
      {!hydrated && <PlainFields />}

      <div className="intake-chat">
        {!started ? (
          // Opening state: one question, email.
          <div>
            <label htmlFor="intake-email" className={labelClass}>
              Email address
            </label>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              {/* Until the island loads, this input belongs to no form, so Enter
                  can't post the hidden plain form. */}
              <input
                id="intake-email"
                form={hydrated ? undefined : "intake-loading"}
                type="email"
                autoComplete="email"
                className={inputClass}
                placeholder="you@company.com"
                ref={emailRef}
                aria-invalid={!!openError}
                aria-describedby={openError ? "intake-email-error" : undefined}
              />
              <button type={hydrated ? "submit" : "button"} className={`${buttonClass} sm:py-4 shrink-0`}>
                <span>Start</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            </div>
            <p id="intake-email-error" role="alert" className="mt-3 text-sm font-mono text-ink empty:hidden">
              {openError}
            </p>
          </div>
        ) : (
          // Fixed height, sized to clear the fixed nav when centered.
          <div
            ref={boxRef}
            className="flex flex-col border border-ink h-[min(46rem,calc(100dvh-9rem))] md:h-[min(46rem,calc(100dvh-11rem))]"
          >
            {/* Your project: progress plus a chip per answer to jump back. */}
            <div className="shrink-0 border-b border-ink p-3 md:p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className={monoLabel}>Your project</span>
                <span className={monoLabel}>
                  {step === "done" ? "Sent" : reviewing ? "Final step · Review" : `${answeredCount} of ${ORDER.length} answered`}
                </span>
              </div>
              <div className="flex gap-1 mt-3" aria-hidden>
                {ORDER.map((k) => (
                  <span
                    key={k}
                    className={`h-1 flex-1 transition-colors duration-300 motion-reduce:transition-none ${isAnswered(answers, k) ? "bg-ink" : "bg-ink/15"}`}
                  />
                ))}
              </div>
              {answeredCount > 0 && step !== "done" && (
                <ul className="flex gap-2 mt-3 overflow-x-auto md:flex-wrap -mx-1 px-1 pb-1 [scrollbar-width:none]">
                  {ORDER.filter((k) => isAnswered(answers, k)).map((k) => (
                    <li key={k} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => edit(k)}
                        className="inline-flex items-center gap-2 border border-ink/30 hover:border-ink px-2 py-1 text-sm max-w-[14rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        aria-label={`Edit ${LABELS[k]}: ${valueOf(answers, k)}`}
                      >
                        <span className="truncate">{valueOf(answers, k)}</span>
                        <Pencil size={12} aria-hidden className="shrink-0 text-ink-muted" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div ref={scrollRef} className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 md:px-6 py-6">
            <ol className="space-y-6" aria-live="polite" aria-label="Conversation">
              {log.map((e) =>
                e.from === "me" ? (
                  <li key={e.id} className="intake-in flex flex-col items-end">
                    <p className="bg-ink text-paper px-4 py-3 max-w-[85%] whitespace-pre-wrap break-words">{e.text}</p>
                    <p className={`${monoLabel} mt-2`}>Sent · just now</p>
                  </li>
                ) : (
                  <li key={e.id} className="intake-in">
                    <p className={`${monoLabel} mb-2`}>Motown</p>
                    <p className="text-lg text-ink max-w-[90%]">{e.text}</p>
                    {e.review && e.id === lastReviewId && reviewing && (
                      <div className="mt-4 border border-ink bg-paper p-4">{reviewRows(step !== "sending")}</div>
                    )}
                    {e.chips && (
                      <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Choices">
                        {e.chips.map((c) => {
                          const open = e.id === lastChipsId && !typing && step !== "sending"
                          const multi = open && step === "service"
                          const picked = multi ? picks.includes(c) : [e.picked].flat().includes(c)
                          return (
                            <button
                              key={c}
                              type="button"
                              disabled={!open}
                              onClick={() => (multi ? toggle(c) : handle(c))}
                              aria-pressed={multi || e.picked !== undefined ? picked : undefined}
                              className={`${chipClass} ${
                                picked ? "bg-ink text-paper" : open ? "hover:bg-ink hover:text-paper" : "opacity-40"
                              } disabled:cursor-default`}
                            >
                              {c}
                            </button>
                          )
                        })}
                      </div>
                    )}
                    {/* Its own row and a count, so it reads as the next step, not one more chip. */}
                    {e.chips && e.id === lastChipsId && step === "service" && !typing && (
                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          disabled={!picks.length}
                          onClick={() => handle("")}
                          className={`${buttonClass} px-5 py-3`}
                        >
                          <span>{picks.length ? `Continue with ${picks.length}` : "Continue"}</span>
                          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                        </button>
                        <p className={monoLabel} aria-live="polite">
                          {picks.length ? "Or pick more" : "Pick one or more first"}
                        </p>
                      </div>
                    )}
                  </li>
                ),
              )}
              {typing && (
                <li className="intake-in" aria-hidden>
                  <p className={`${monoLabel} mb-2`}>Motown</p>
                  <span className="intake-dots inline-flex gap-1 py-2">
                    <span />
                    <span />
                    <span />
                  </span>
                </li>
              )}
            </ol>

            {step === "sending" && (
              <p role="status" className="mt-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em]">
                <span
                  className="h-4 w-4 border-2 border-current/30 border-t-current rounded-full animate-spin [animation-duration:0.6s]"
                  aria-hidden
                />
                Sending
              </p>
            )}

            {step === "error" && (
              <div ref={errorRef} role="alert" className="mt-8 border-2 border-ink p-5">
                <p className={`${monoLabel} mb-2`}>Not sent</p>
                <p className="font-display text-2xl font-bold tracking-tight">That didn't go through.</p>
                <p className="mt-2 text-ink-muted">{sendError} Your answers are still here.</p>
                <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button ref={retryRef} type="button" onClick={submit} className={buttonClass}>
                    <span>Try again</span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                  </button>
                  <p className="text-sm">
                    Or email{" "}
                    <a href="mailto:contact@motowntech.com" className="link-underline font-medium">
                      contact@motowntech.com
                    </a>
                  </p>
                </div>
              </div>
            )}

            {step === "done" && (
              <div ref={resultRef} tabIndex={-1} role="status" className="intake-in mt-8 border-2 border-ink bg-paper-2 p-5 md:p-6 focus:outline-hidden">
                <p className={`${monoLabel} mb-2`}>Sent</p>
                <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance">
                  Thanks, <span className="italic text-accent">{answers.firstName}</span>. We usually reply within 24 hours.
                </p>
                <p className={`${monoLabel} mt-6 mb-3`}>What you sent</p>
                {reviewRows(false)}
              </div>
            )}

            </div>

            {step !== "done" && step !== "sending" && step !== "error" && current && (
              <div className="shrink-0 border-t border-ink px-4 md:px-6 pt-2 pb-3">
                <label htmlFor="intake-input" className="sr-only">
                  {current.ask}
                </label>
                <div className="flex items-end gap-3">
                  {current.long ? (
                    <textarea
                      ref={inputRef}
                      id="intake-input"
                      rows={2}
                      className={`${inputClass} resize-none`}
                      placeholder={current.placeholder}
                      value={draft}
                      onChange={(e) => (setDraft(e.target.value), setBlankError(""))}
                      onKeyDown={onKeyDown}
                      aria-invalid={!!blankError}
                      aria-describedby={blankError ? "intake-blank intake-hint" : "intake-hint"}
                    />
                  ) : (
                    <input
                      ref={inputRef}
                      id="intake-input"
                      type={current.type ?? "text"}
                      inputMode={current.type === "tel" ? "tel" : undefined}
                      autoComplete={current.autoComplete ?? "off"}
                      className={inputClass}
                      placeholder={current.placeholder}
                      value={draft}
                      onChange={(e) => (setDraft(e.target.value), setBlankError(""))}
                      aria-invalid={!!blankError}
                      aria-describedby={blankError ? "intake-blank" : undefined}
                    />
                  )}
                  <button type="submit" className={`${buttonClass} px-4 py-3 shrink-0`} disabled={typing}>
                    <span>Send</span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                  </button>
                </div>
                <p id="intake-blank" role="alert" className="mt-2 text-sm font-mono text-ink empty:hidden">
                  {blankError}
                </p>
                {current.long && (
                  <p id="intake-hint" className={`${monoLabel} mt-2 hidden md:block`}>
                    Enter sends · Shift+Enter adds a line
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* honeypot: bots fill this, /api/contact drops the submission */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Cloudflare Turnstile: only shows a challenge when it can't confirm
          the visitor silently. React never renders into it. */}
      <div ref={turnstileRef} className="mt-6" />
    </form>
  )
}

// The original form, field for field: what the server renders and what
// visitors without JavaScript use. Removed once the chat takes over.
function PlainFields() {
  return (
    <div className="intake-plain space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative">
          <label htmlFor="firstName" className={labelClass}>
            First Name
          </label>
          <input type="text" id="firstName" name="firstName" autoComplete="given-name" className={inputClass} placeholder="John" required />
        </div>
        <div className="relative">
          <label htmlFor="lastName" className={labelClass}>
            Last Name
          </label>
          <input type="text" id="lastName" name="lastName" autoComplete="family-name" className={inputClass} placeholder="Doe" required />
        </div>
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>
          Email Address
        </label>
        <input type="email" id="email" name="email" autoComplete="email" className={inputClass} placeholder="john@example.com" required />
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          inputMode="tel"
          autoComplete="tel-national"
          maxLength={14}
          pattern="\(\d{3}\) \d{3}-\d{4}"
          title="10-digit US phone number"
          className={inputClass}
          placeholder="(555) 123-4567"
        />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          Project Details
        </label>
        <p id="message-hint" className="text-sm text-ink-muted mb-1">
          A few lines is plenty: how it works today, what you want it to do instead, and when you need it.
        </p>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-describedby="message-hint"
          className={`${inputClass} resize-none`}
          placeholder={"Today: orders come in by email and get retyped into a spreadsheet.\nInstead: one place to track them, with alerts when stock runs low.\nWhen: before the spring rush."}
          required
        />
      </div>
      <button type="submit" className={`${buttonClass} w-full`}>
        <span>Send Message</span>
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>
    </div>
  )
}
