type CheckState = "loading" | "ready" | "error";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const SEND_FAILED = "I couldn’t send your message. Please try again in a moment.";

export function setUpContactForm(form: HTMLFormElement): void {
  const status = form.querySelector<HTMLElement>("[data-contact-status]");
  const started = form.querySelector<HTMLInputElement>("[data-contact-started]");
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
  const holder = form.querySelector<HTMLElement>("[data-turnstile]");
  if (!status || !started || !button || !holder) return;

  const label = button.textContent ?? "Send message";
  let check: CheckState = "loading";
  let widgetId: string | undefined;

  const announce = (kind: "" | "pending" | "success" | "error", text: string, moveFocus = false) => {
    status.dataset.kind = kind;
    status.textContent = text;
    if (moveFocus) status.focus({ preventScroll: true });
  };
  const checkFailed = () => {
    check = "error";
    announce("error", "The security check did not load. Refresh the page and try again.");
  };
  const checkReady = () => {
    check = "ready";
    // Clears only its own waiting note, never the result of a sent message.
    if (status.dataset.kind === "pending") announce("", "");
  };
  const renderCheck = () => {
    widgetId = window.turnstile?.render(holder, {
      sitekey: holder.dataset.sitekey ?? "",
      action: "turnstile-spin-v2",
      theme: "light",
      size: "flexible",
      callback: checkReady,
      "expired-callback": () => { check = "loading"; },
      "error-callback": checkFailed,
    }) ?? undefined;
  };
  const resetCheck = () => {
    check = "loading";
    if (widgetId) window.turnstile?.reset(widgetId);
  };

  started.value = String(Date.now());
  if (holder.dataset.sitekey) {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.addEventListener("load", renderCheck);
    script.addEventListener("error", checkFailed);
    document.head.append(script);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.getAttribute("aria-busy") === "true") return;
    if (check !== "ready") {
      if (check === "error") checkFailed();
      else announce("pending", "The security check is still running. Try again in a moment.");
      return;
    }
    form.setAttribute("aria-busy", "true");
    button.disabled = true;
    button.textContent = "Sending…";
    announce("pending", "Sending your message…");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
        headers: { Accept: "application/json", "Content-Type": "application/json" },
      });
      const result = await response.json().catch(() => ({})) as { message?: string };
      if (!response.ok) throw new Error(result.message || SEND_FAILED);
      form.reset();
      started.value = String(Date.now());
      announce("success", "Thanks. Your message is on its way.", true);
    } catch (error) {
      // A network failure is a TypeError with browser wording, so it gets our own.
      announce("error", error instanceof Error && !(error instanceof TypeError) ? error.message : SEND_FAILED, true);
    } finally {
      resetCheck();
      form.removeAttribute("aria-busy");
      button.disabled = false;
      button.textContent = label;
    }
  });
}
