import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="space-y-2">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-zinc-300"
        >
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        className={[
          "alpha-focus h-11 w-full rounded-xl border bg-white/[0.035] px-3.5 text-sm text-white outline-none placeholder:text-zinc-600",
          error
            ? "border-rose-500/50"
            : "border-white/10 hover:border-white/15",
          className,
        ].join(" ")}
        {...props}
      />

      {error ? (
        <p className="text-xs text-rose-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}