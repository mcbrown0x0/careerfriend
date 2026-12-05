"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import { isEmail } from "@/lib/utils";
import { useJobs } from "@/store/jobs-store";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { LogoMark } from "@/components/layout/logo";

type Mode = "login" | "register";

/** Simulated sign in / sign up. No account is created and no password is stored or checked. */
export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { setSignedIn } = useJobs();
  const { toast } = useToast();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; password?: string }>({});
  const isRegister = mode === "register";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (isRegister && name.trim().length < 2) next.name = "Enter your name.";
    if (!isEmail(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSignedIn(true);
    toast({ title: isRegister ? "Demo account ready" : "Signed in (demo)", description: "No real account is created." });
    router.push("/");
  };

  return (
    <div className="mx-auto w-full max-w-md px-3 py-8 sm:py-12">
      <div className="rounded-lg border border-border bg-white p-6">
        <LogoMark className="mb-3" />
        <h1 className="text-2xl font-bold">{isRegister ? "Create your account" : "Sign in"}</h1>
        <div className="mt-3 flex gap-2 rounded-md bg-secondary p-3 text-[13px] text-foreground/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>Demo only. Any email and an 8+ character password work, and nothing is stored or sent.</p>
        </div>
        <form onSubmit={submit} noValidate className="mt-4 space-y-4">
          {isRegister && (
            <div>
              <Label htmlFor="a-name">Full name</Label>
              <Input id="a-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} />
              <FieldError>{errors.name}</FieldError>
            </div>
          )}
          <div>
            <Label htmlFor="a-email">Email</Label>
            <Input id="a-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} />
            <FieldError>{errors.email}</FieldError>
          </div>
          <div>
            <Label htmlFor="a-pass">Password</Label>
            <Input
              id="a-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
              aria-invalid={!!errors.password}
            />
            <FieldError>{errors.password}</FieldError>
          </div>
          <Button type="submit" className="w-full" size="lg">
            {isRegister ? "Create account" : "Sign in"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </>
          ) : (
            <>
              New to CareerFriend?{" "}
              <Link href="/register" className="font-semibold text-primary hover:underline">
                Create an account
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
