"use client";

import { useState, useCallback } from "react";

interface CopyButtonProps {
  text: string;
  className?: string;
  size?: "default" | "large";
}

export function CopyButton({
  text,
  className = "",
  size = "default",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  }, [text]);

  const sizeClass =
    size === "large"
      ? "px-6 py-3.5 text-sm rounded-xl"
      : "px-4 py-2 text-sm rounded-xl";

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-2.5 border border-border bg-card font-medium text-muted transition-all duration-500 hover:border-border-hover hover:text-white active:scale-[0.98] ${sizeClass} ${className}`}
      aria-label="Copy contract address"
    >
      {copied ? (
        <>
          <CheckIcon />
          Contract copied.
        </>
      ) : (
        <>
          <CopyIcon />
          Copy Contract
        </>
      )}
    </button>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
