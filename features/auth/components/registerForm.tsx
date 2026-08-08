"use client";

import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister } from "../hooks/useRegister";
import { RegisterFormValues, registerSchema } from "../schema/auth";
import AuthForm from "./authForm";
import FormInput from "@/features/users/components/form/formInput";
import SubmitButton from "@/features/users/components/form/sumbitButton";
import AuthFooter from "./authFooter";


export default function RegisterForm() {
  const registerUser = useRegister();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema) as Resolver<RegisterFormValues>,
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: RegisterFormValues) {
    await registerUser.mutateAsync(data);
  }

  return (
    <AuthForm title="Register">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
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

        <FormInput
          label="Password"
          type="password"
          placeholder="********"
          register={register("password")}
          error={errors.password}
        />

        <SubmitButton
          type="submit"
          loading={registerUser.isPending || isSubmitting}
        >
          Register
        </SubmitButton>
      </form>

      <div className="mt-6">
        <AuthFooter
          text="Already have an account?"
          linkText="Login"
          href="/login"
        />
      </div>

    </AuthForm>
  );
}