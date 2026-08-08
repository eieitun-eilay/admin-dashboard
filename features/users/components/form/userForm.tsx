"use client";

import { useEffect, useMemo } from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "./formInput";
import SubmitButton from "./sumbitButton";
import { useCreateUser } from "../../hooks/useUsersCreate";
import { useUpdateUser } from "../../hooks/useUsersUpdate";
import { createUserSchema, updateUserSchema } from "../../schema/userCreateaFrom";
import { User } from "../../services/users";

export type UserFormValues = {
  name: string;
  email: string;
  password?: string;
  role?: string;
};

type Props = {
  mode?: "create" | "edit";
  user?: User;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export default function UserForm({
  mode = "create",
  user,
  onSuccess,
  onCancel,
}: Props) {
  const isEdit = mode === "edit";
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();

  const defaultValues = useMemo<UserFormValues>(() => ({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
    role: user?.role ?? "User",
  }), [user?.name, user?.email, user?.role]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UserFormValues>({
    resolver: zodResolver(isEdit ? updateUserSchema : createUserSchema) as Resolver<UserFormValues>,
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  async function onSubmit(data: UserFormValues) {
    try {
      if (isEdit && user?.id) {
        await updateUser.mutateAsync({
          id: user.id,
          data: {
            name: data.name,
            email: data.email,
            role: data.role,
          },
        });
      } else {
        await createUser.mutateAsync({
          name: data.name,
          email: data.email,
          password: data.password ?? "",
        });
      }

      reset({
        name: "",
        email: "",
        password: "",
        role: "User",
      });

      onSuccess?.();
    } catch (error) {
      console.error(error);
    }
  }

  const isLoading = createUser.isPending || updateUser.isPending || isSubmitting;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border bg-white p-6"
    >
      <h2 className="text-2xl font-semibold">
        {isEdit ? "Edit User" : "Create Admin User"}
      </h2>

      <FormInput
        label="Name"
        placeholder="John Doe"
        register={register("name")}
        error={errors.name}
      />

      <FormInput
        label="Email"
        type="email"
        placeholder="john@example.com"
        register={register("email")}
        error={errors.email}
      />

      {isEdit ? (
        <FormInput
          label="Role"
          placeholder="User"
          register={register("role")}
          error={errors.role}
        />
      ) : (
        <FormInput
          label="Password"
          type="password"
          placeholder="********"
          register={register("password")}
          error={errors.password}
        />
      )}

      <div className="flex flex-wrap items-center gap-2">
        <SubmitButton type="submit" loading={isLoading}>
          {isEdit ? "Save Changes" : "Create User"}
        </SubmitButton>

        <SubmitButton
          type="button"
          onClick={onCancel}
          variant="secondary"
        >
          Cancel
        </SubmitButton>
      </div>
    </form>
  );
}
