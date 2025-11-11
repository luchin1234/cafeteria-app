import React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" };
export function Button({ className="", variant="default", ...props }: Props) {
  const base = "inline-flex items-center justify-center px-4 py-2 rounded-md border text-sm transition";
  const styles = variant === "outline" ? "bg-white border-gray-300 hover:bg-gray-50" : "bg-black text-white border-transparent hover:opacity-90";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
