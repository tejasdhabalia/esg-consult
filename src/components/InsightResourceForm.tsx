"use client";

import Script from "next/script";
import { useId, useMemo, useState } from "react";
import { validateBusinessEmail } from "@/lib/businessEmail";
import { getRecaptchaToken } from "@/lib/recaptcha-client";
import { insightResources, type InsightResourceKey } from "@/lib/insight-resources";
import { trackGenerateLead } from "@/lib/analytics";
import { proseLinkOnDark } from "@/lib/link-styles";

interface Props {
  resourceKey: InsightResourceKey;
  theme?: "light" | "dark";
}

type FormState = "idle" | "loading" | "done" | "error";

export default function InsightResourceForm({ resourceKey, theme = "light" }: Props) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const action = "insight_resource_download";
  const resource = insightResources[resourceKey];
  const isDark = theme === "dark";

  const [form, setForm] = useState({ name: "", email: "", website: "" });
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Unique per instance, so two forms on one page never share field ids.
  // Hooks must stay above the early return for the success state: a hook
  // below it is skipped after success and React crashes (error #300). That
  // happened from 22 November to 2 December 2026.
  const instanceId = useId();
  const emailValidation = useMemo(() => validateBusinessEmail(form.email), [form.email]);
  const emailError = form.email && !emailValidation.ok ? emailValidation.message : "";

  const inputCls = `w-full rounded-lg px-3 py-2.5 text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    isDark
      ? "bg-slate-800 border-slate-600 text-white placeholder-slate-400"
      : "bg-white border-slate-300 text-slate-900 placeholder-slate-400"
  }`;
  const labelCls = `block text-xs font-medium mb-1 ${isDark ? "text-slate-200" : "text-slate-700"}`;
  const helperCls = `text-xs ${isDark ? "text-slate-300" : "text-slate-500"}`;
  const errorCls = `mt-2 text-sm ${isDark ? "text-rose-200" : "text-red-600"}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim()) {
      setStatus("error");
      setErrorMsg("Name is required.");
      return;
    }

    if (!emailValidation.ok) {
      setStatus("error");
      setErrorMsg(emailValidation.message);
      return;
    }

    setStatus("loading");

    try {
      const captchaToken = await getRecaptchaToken(siteKey || "", action);
      const res = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          formType: "insight_resource_download",
          resourceKey,
          name: form.name.trim(),
          email: emailValidation.normalizedEmail,
          website: form.website,
          captchaToken,
          captchaAction: action,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Submission failed. Please try again.");
        return;
      }

      setStatus("done");
      trackGenerateLead("insight_resource", { resource_key: resourceKey });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed. Please try again.");
    }
  }

  if (status === "done") {
    const firstName = form.name.split(" ")[0];
    return (
      <div className={`text-center py-2 ${isDark ? "text-white" : "text-slate-800"}`}>
        <div className="text-2xl mb-2">&#10003;</div>
        <p className="font-semibold text-sm mb-1">Thank you, {firstName}.</p>
        <p className={`text-xs mb-4 ${isDark ? "text-slate-300" : "text-slate-500"}`}>
          Your {resource.shortLabel} is ready. You will also receive it at your email shortly.
        </p>
        <a
          href={resource.filePath}
          download
          className="inline-block bg-white text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          Download now
        </a>
      </div>
    );
  }

  const idPrefix = `resource-${resource.key}-${instanceId.replace(/:/g, "")}`;
  const canSubmit = !!form.name.trim() && emailValidation.ok && !!siteKey && status !== "loading";

  return (
    <div className="space-y-3">
      {siteKey ? (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`} strategy="afterInteractive" />
      ) : null}

      <form className="space-y-3" onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelCls}>
            Your name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            autoComplete="given-name"
            placeholder="First name"
            className={inputCls}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelCls}>
            Work email
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputCls}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          {emailError ? <p className={errorCls}>{emailError}</p> : null}
        </div>

        {status === "error" && errorMsg ? <p className={errorCls}>{errorMsg}</p> : null}

        {/*
          Consent notice. Rendered unconditionally: it describes what we do
          with the address and must not depend on whether an unrelated
          environment variable is set.
        */}
        <p className={helperCls}>
          We use your email to send this document and to follow up once. We will not add you to a mailing
          list. Held for 24 months. You can request a copy or deletion at any time from our{" "}
          <a href="/privacy/request" className={isDark ? proseLinkOnDark : "underline underline-offset-2"}>
            data request page
          </a>
          .
        </p>

        {!siteKey ? (
          <p className={helperCls}>
            reCAPTCHA is not configured yet. Add NEXT_PUBLIC_RECAPTCHA_SITE_KEY and RECAPTCHA_SECRET_KEY.
          </p>
        ) : (
          <p className={helperCls}>
            Protected by reCAPTCHA. Google Privacy Policy and Terms of Service apply.
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full bg-white text-slate-900 font-semibold text-sm py-2.5 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {status === "loading" ? "Sending…" : `Get the ${resource.shortLabel}`}
        </button>
        <p className={`text-center text-xs ${isDark ? "text-slate-400" : "text-slate-400"}`}>
          No mailing list. No spam.
        </p>
      </form>
    </div>
  );
}
