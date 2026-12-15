import { test } from "node:test";
import assert from "node:assert/strict";
import { splitName, phoneDigits, formatPhone, findCorrection, isConfirm, composeMessage } from "../src/lib/intake.mjs";

test("splitName", () => {
    assert.deepEqual(splitName("  Maria de la Cruz "), { first: "Maria", last: "de la Cruz" });
    assert.deepEqual(splitName("Maria"), { first: "Maria", last: "" });
});

test("phone", () => {
    assert.equal(phoneDigits("+1 (555) 123-4567"), "5551234567");
    assert.equal(phoneDigits("555-1234"), null);
    assert.equal(formatPhone("5551234567"), "(555) 123-4567");
});

test("findCorrection", () => {
    assert.deepEqual(findCorrection("actually my email is dan@new.com", "today"), { email: "dan@new.com" });
    assert.deepEqual(findCorrection("dan@new.com", "service"), { email: "dan@new.com" });
    assert.deepEqual(findCorrection("my number is 555 123 4567", "timing"), { phone: "(555) 123-4567" });
    // An address inside a real answer stays part of the answer.
    assert.equal(findCorrection("Orders come in to orders@acme.com and get retyped", "today"), null);
    assert.equal(findCorrection("dan@new.com", "email"), null);
    assert.equal(findCorrection("5551234567", "phone"), null);
    assert.deepEqual(findCorrection("dan@new.com", "review"), { email: "dan@new.com" });
});

test("isConfirm", () => {
    for (const t of ["ok", "Yes", "yes!", "send it", "Looks good ✓"]) assert.ok(isConfirm(t), t);
    for (const t of ["no", "ok but change the phone"]) assert.ok(!isConfirm(t), t);
});

test("composeMessage", () => {
    assert.equal(
        composeMessage({ service: "AI", today: "Email", instead: "An app", timing: "Just exploring" }),
        "Service: AI\nHow it works today: Email\nWhat they want instead: An app\nTiming: Just exploring",
    );
});
