"use client";

import { useState } from "react";

const EMAIL = "iamanitinsharma@gmail.com";
const PHONE = "+919034759540";

export function SayHelloLink() {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    if (!navigator.clipboard) {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <button
      type="button"
      className="say-hello-link"
      onClick={handleClick}
      aria-label={`Copy email address ${EMAIL}`}
    >
      Say hello
      <span className="copy-tooltip" role="tooltip">
        {copied ? "Copied" : "Copy email"}
      </span>
    </button>
  );
}

export function CallLink() {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(PHONE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className="say-hello-link"
      onClick={handleClick}
      aria-label={`Copy phone number ${PHONE}`}
    >
      Call
      <span className="copy-tooltip" role="tooltip">
        {copied ? "Copied" : "Copy number"}
      </span>
    </button>
  );
}
