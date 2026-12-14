"use client";

import { useState } from "react";

export function CopyCode({ name, code }: { name: string; code: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy it manually.");
    }
  }

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-neutral-200 px-4 py-2">
        <code className="mr-auto text-xs">{name}</code>
        <output className="text-xs text-neutral-600">{status}</output>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${name}`}
          className="cursor-pointer rounded-md border border-neutral-300 px-3 py-1 text-xs font-medium hover:bg-neutral-200"
        >
          Copy
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
