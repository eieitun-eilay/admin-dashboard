type Props = {
  loading?: boolean;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
};


export default function SubmitButton({
  loading,
  children,
  type = "submit",
  onClick,
  variant = "primary",
  fullWidth = true,
}: Props) {
  return (
    <button
      type={type}
      disabled={loading}
      onClick={onClick}
      className={`flex items-center justify-center rounded-xl px-6 py-3.5 text-base font-semibold transition-all duration-150 active:scale-[0.99] disabled:opacity-50 ${
        fullWidth ? "w-full" : "w-auto"
      } ${
        variant === "primary"
          ? "bg-[#0052FF] text-white hover:bg-blue-700 shadow-sm"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
      }`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}