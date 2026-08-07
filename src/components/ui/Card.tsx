import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  elevated?: boolean;
};

export function Card({
  children,
  elevated = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={[
        elevated ? "alpha-surface-elevated" : "alpha-surface",
        "rounded-[var(--alpha-radius-lg)] p-5",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}