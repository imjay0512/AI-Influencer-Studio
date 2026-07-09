export default function Button({
  children,
  onClick,
  className = "",
}) {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-600 hover:bg-blue-500 transition rounded-xl px-5 py-3 font-semibold ${className}`}
    >
      {children}
    </button>
  );
}