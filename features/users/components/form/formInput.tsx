import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
};

export default function FormInput({
  label,
  type = "text",
  placeholder,
  register,
  error,
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium ">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className="w-full rounded-md border px-3 py-2 outline-none focus:border-blue-500"
      />

      {error && (
        <p className="text-sm text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}