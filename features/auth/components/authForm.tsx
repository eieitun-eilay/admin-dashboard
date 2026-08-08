"use client";

import { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export default function AuthForm({
  title,
  children,
}: Props) {
  return (
    <div className="mx-auto mt-20 w-full max-w-md rounded-xl border bg-white p-8 shadow">
      <h1 className="mb-8 text-center text-3xl font-bold">
        {title}
      </h1>

      {children}
    </div>
  );
}