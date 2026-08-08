"use client";

import Link from "next/link";

type Props = {
  text: string;
  linkText: string;
  href: string;
};

export default function AuthFooter({
  text,
  linkText,
  href,
}: Props) {
  return (
    <div className="text-center text-sm">
      {text}{" "}
      <Link
        href={href}
        className="font-semibold text-blue-600 hover:underline"
      >
        {linkText}
      </Link>
    </div>
  );
}