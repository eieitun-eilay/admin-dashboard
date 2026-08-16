"use client";

import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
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
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema) as Resolver<LoginFormValues>,
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(data: LoginFormValues) {
    await login.mutateAsync(data);
  }

  return (
    <AuthForm
      title="Log in to your account."
      description="Enter your email address and password to log in."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
        <FormInput
          label="Email Address"
          type="email"
          placeholder="Email Address"
          register={register("email")}
          error={errors.email}
        />

        <div className="relative">
          <FormInput
            label="Password"
            type="password"
            placeholder="Password"
            register={register("password")}
            error={errors.password}
          />
          <Link
            href="/forgot-password"
            className="absolute right-0 top-0 text-sm font-semibold text-blue-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <div className="pt-2 flex justify-center w-full">
          <SubmitButton
            type="submit"
            fullWidth={true}
            loading={login.isPending || isSubmitting}
          >
            Login
          </SubmitButton>
        </div>
      </form>

      <div className="mt-8">
        <AuthFooter
          text="Don't have an account?"
          linkText="Sign Up"
          href="/register"
        />
      </div>
    </AuthForm>
  );
}