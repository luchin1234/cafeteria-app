export function Badge({
  className = "",
  variant = "secondary",
  ...props
}: any) {
  const styles =
    variant === "secondary"
      ? "bg-gray-100 text-gray-800"
      : "bg-black text-white";

  return (
    <span
      className={`inline-block text-xs px-2 py-1 rounded-full ${styles} ${className}`}
      {...props}
    />
  );
}
