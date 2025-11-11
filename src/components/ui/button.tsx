import React from "react";

type Size = "sm" | "md" | "lg";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: Size;
};

export function Button({
  className = "",
  variant = "default",
  size = "md",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-md border text-sm transition";
  const variants =
    variant === "outline"
      ? "bg-white text-gray-900 border-gray-300 hover:bg-gray-50"
      : "bg-black text-white border-transparent hover:opacity-90";
  const sizes =
    size === "sm"
      ? "px-3 py-1.5 text-sm"
      : size === "lg"
      ? "px-5 py-3 text-base"
      : "px-4 py-2";

  return <button className={`${base} ${variants} ${sizes} ${className}`} {...props} />;
}
