import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

import { AuthNotConfigured } from "@/components/auth-not-configured";
import { isClerkConfigured } from "@/lib/foundation-status";

export const metadata: Metadata = { title: "Sign up" };

export default function SignUpPage() {
  if (!isClerkConfigured) return <AuthNotConfigured />;
  return (
    <div className="flex justify-center">
      <SignUp />
    </div>
  );
}
