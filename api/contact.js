// Contact form handler (Vercel Function). Sends the form as a plain-text
// email through Resend's REST API.
// Env: RESEND_API_KEY, CONTACT_TO (inbox), CONTACT_FROM (address on a domain
// verified in Resend, e.g. "Motown Website <website@motowntech.com>"),
// TURNSTILE_SECRET_KEY (Cloudflare Turnstile widget secret).

const REQUIRED = ["firstName", "lastName", "email", "message"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body) => Response.json(body, { status });

// Cloudflare Turnstile check. Fails closed: no secret means no email.
async function turnstileOk(token, ip) {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret) {
        console.error("TURNSTILE_SECRET_KEY is not set");
        return false;
    }
    if (typeof token !== "string" || !token) return false;
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    try {
        const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
        const result = await res.json();
        if (!result.success) console.error("Turnstile rejected", result["error-codes"]);
        return result.success === true;
    } catch (error) {
        console.error("Turnstile unreachable", error);
        return false;
    }
}

export async function POST(request) {
    let form;
    try {
        form = await request.formData();
    } catch {
        return json(400, { success: false, message: "Invalid form data." });
    }

    // Honeypot: real visitors never see this field. Pretend success to bots.
    if (form.get("botcheck")) return json(200, { success: true });

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
    if (!(await turnstileOk(form.get("cf-turnstile-response"), ip))) {
        return json(403, {
            success: false,
            message: "We couldn't confirm you're not a bot. Please wait a moment and try again.",
        });
    }

    const fields = {};
    for (const [key, value] of form) {
        if (key === "botcheck" || key === "cf-turnstile-response" || typeof value !== "string") continue;
        fields[key.slice(0, 100)] = value.trim().slice(0, 5000);
    }
    if (Object.keys(fields).length > 30) {
        return json(400, { success: false, message: "Too many fields." });
    }
    if (REQUIRED.some((k) => !fields[k])) {
        return json(400, { success: false, message: "Please fill in all required fields." });
    }
    if (!EMAIL_RE.test(fields.email)) {
        return json(400, { success: false, message: "Please enter a valid email address." });
    }

    const name = `${fields.firstName} ${fields.lastName}`.replace(/[\r\n]+/g, " ");
    const text = Object.entries(fields)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n\n");

    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: process.env.CONTACT_FROM,
            to: process.env.CONTACT_TO,
            reply_to: fields.email,
            subject: `New inquiry from ${name}`.slice(0, 200),
            text,
        }),
    });

    if (!res.ok) {
        console.error("Resend error", res.status, await res.text());
        return json(502, { success: false, message: "Something went wrong. Please try again." });
    }
    return json(200, { success: true });
}
