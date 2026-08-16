"use client";

import { ReactNode } from "react";
import Image from "next/image";

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

export default function AuthForm({ title, description, children }: Props) {
  return (
    <div className="min-h-screen w-full bg-white">
      {/* Container stretched to full viewport height */}
      <div className="mx-auto flex min-h-screen w-full max-w-350 p-3 lg:p-6">
        
        {/* Left Side: Vertically Centered Form Content */}
        <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
          <div className="mx-auto w-full max-w-lg">
            
            {/* Brand Logo */}
            <div className="mb-10 flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Coinito
              </span>
            </div>

            {/* Title & Subtitle */}
            <div className="mb-8">
              <h1 className="whitespace-nowrap text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl lg:text-[32px]">
                {title}
              </h1>
              {description && (
                <p className="mt-2 text-sm text-gray-500">{description}</p>
              )}
            </div>

            {/* Form Content */}
            {children}
          </div>
        </div>

        {/* Right Side: Hero Visual Panel */}
        <div className="relative hidden w-full overflow-hidden rounded-[32px] bg-[#0052FF] lg:flex lg:w-1/2 lg:flex-col lg:items-center lg:justify-between lg:p-12 text-center text-white">
          
          {/* Background Decorative Circles */}
          <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/10 blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Top Spacer to keep center balanced */}
          <div className="h-4" />

          {/* Central Image Mockup */}
          <div className="relative z-10 my-auto flex w-full max-w-xl items-center justify-center p-4">
            <div className="relative w-full aspect-[16/10] drop-shadow-2xl transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/images/auth-dashboard-illustration.png"
                alt="Dashboard preview"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Bottom Marketing Text */}
          <div className="relative z-10 max-w-md pb-4">
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              The easiest way to manage your portfolio.
            </h2>
            <p className="mt-3 text-sm text-blue-100/90 font-normal">
              Join the Coinito community now!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}