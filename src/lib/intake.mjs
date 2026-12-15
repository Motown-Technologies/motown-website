// Pure helpers for the contact intake chat (ContactIntake.tsx). No DOM here,
// so test/intake.test.mjs can run them under node --test.

// Same rule as api/contact.js, so the chat never accepts what the server rejects.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_IN_TEXT = /[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}/i;
const PHONE_IN_TEXT = /\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
const CORRECTION = /\b(actually|my (e-?mail|phone|number|cell)|wrong|typo|meant|correct(ion)?|change|update)\b/i;

/** "Maria de la Cruz" -> first "Maria", last "de la Cruz". One word -> last "". */
export function splitName(text) {
    const parts = text.trim().split(/\s+/).filter(Boolean);
    return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

/** 10 US digits from anything a person might type, or null. Drops a leading 1. */
export function phoneDigits(text) {
    let digits = String(text).replace(/\D/g, "");
    if (digits.length === 11 && digits[0] === "1") digits = digits.slice(1);
    return digits.length === 10 ? digits : null;
}

/** "5551234567" -> "(555) 123-4567", the format the old form sent. */
export function formatPhone(digits) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

/**
 * "actually my email is x@y.com" while on another question -> { email }.
 * Only email and phone, and only when the message says it is a correction or
 * is nothing but the address or number. Free text otherwise stays an answer.
 */
export function findCorrection(text, step) {
    const t = text.trim();
    const email = t.match(EMAIL_IN_TEXT)?.[0];
    if (email && step !== "email" && (CORRECTION.test(t) || t === email || step === "review")) {
        return { email: email.replace(/[.]+$/, "") };
    }
    const phone = t.match(PHONE_IN_TEXT)?.[0];
    const digits = phone && phoneDigits(phone);
    if (digits && step !== "phone" && (CORRECTION.test(t) || t === phone.trim() || step === "review")) {
        return { phone: formatPhone(digits) };
    }
    return null;
}

/** Typing these on the review step sends. */
export function isConfirm(text) {
    return /^(ok(ay)?|yes|yep|yeah|y|send( it)?|looks good|confirm|go)[.! ✓]*$/i.test(text.trim());
}

/** The extra answers as labeled lines, sent as the existing `message` field. */
export function composeMessage(a) {
    return [
        `Service: ${a.service}`,
        `How it works today: ${a.today}`,
        `What they want instead: ${a.instead}`,
        `Timing: ${a.timing}`,
    ].join("\n");
}
