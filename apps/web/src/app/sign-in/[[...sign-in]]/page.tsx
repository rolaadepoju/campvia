import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

import { AuthNotConfigured } from "@/components/auth-not-configured";
import { isClerkConfigured } from "@/lib/foundation-status";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  if (!isClerkConfigured) return <AuthNotConfigured />;
  return (
    <div className="flex justify-center">
      <SignIn />
    </div>
  );
}
