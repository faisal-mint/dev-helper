"use client";

import { useCallback, useState } from "react";

export function CopyButton(props: { text: string; label?: string }) {
  const [done, setDone] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      setDone(false);
    }
  }, [props.text]);

  return (
    <button
      type="button"
      onClick={onCopy}
      className="dh-btn dh-btn-ghost dh-btn-sm"
    >
      {done ? "Copied" : props.label ?? "Copy"}
    </button>
  );
}
