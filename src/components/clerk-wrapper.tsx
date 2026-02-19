"use client";

import { useEffect, useState } from "react";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

function AuthHeader() {
  return (
    <header className="flex justify-end items-center p-4 gap-4 h-16">
      <SignedOut>
        <SignInButton />
        <SignUpButton>
          <button className="bg-foreground text-background rounded-full font-medium text-sm px-4 h-10 cursor-pointer">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </header>
  );
}

export function ClerkWrapper({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <>
        <header className="flex justify-end items-center p-4 gap-4 h-16" />
        {children}
      </>
    );
  }

  return (
    <ClerkProvider>
      <AuthHeader />
      {children}
    </ClerkProvider>
  );
}
