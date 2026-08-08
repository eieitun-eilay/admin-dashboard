"use client";

import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useLogin";
import { LoginFormValues, loginSchema } from "../schema/auth";
import AuthForm from "./authForm";
import FormInput from "@/features/users/components/form/formInput";
import SubmitButton from "@/features/users/components/form/sumbitButton";
import AuthFooter from "./authFooter";

export default function LoginForm() {
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema) as Resolver<LoginFormValues>,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginFormValues) {
    await login.mutateAsync(data);
  }

  return (
    <AuthForm title="Login">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <FormInput
          label="Email"
          type="email"
          placeholder="john@example.com"
          register={register("email")}
          error={errors.email}
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="********"
          register={register("password")}
          error={errors.password}
        />

        <SubmitButton
          type="submit"
          loading={login.isPending || isSubmitting}
        >
          Login
        </SubmitButton>
      </form>

      <div className="mt-6">
        <AuthFooter
          text="Don't have an account?"
          linkText="Register"
          href="/register"
        />
      </div>

    </AuthForm>
  );
}