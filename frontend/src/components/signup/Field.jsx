import React from "react";

const INPUT_CLASSES =
  "w-full bg-transparent border-2 border-current px-4 py-3 font-body text-lg outline-none focus:bg-[hsl(var(--primary))] focus:text-[hsl(var(--primary-foreground))] focus:border-[hsl(var(--primary))]";

export default function Field({ label, multiline = false, testId, ...inputProps }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      {multiline ? (
        <textarea
          className={INPUT_CLASSES + " resize-none"}
          data-testid={testId}
          {...inputProps}
        />
      ) : (
        <input className={INPUT_CLASSES} data-testid={testId} {...inputProps} />
      )}
    </label>
  );
}
