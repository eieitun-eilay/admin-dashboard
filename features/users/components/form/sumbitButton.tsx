type Props = {
  loading?: boolean;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  variant?: "primary" | "secondary";
};


export default function SubmitButton({
  loading,
  children,
  type = "submit",
  onClick,
  variant = "primary",
}: Props) {
  return (
    <button
      type={type}
      disabled={loading}
      onClick={onClick}
      className={
        variant === "primary"
          ? "rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          : "rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
      }
    >
      {loading ? "Loading..." : children}
    </button>
  );
}