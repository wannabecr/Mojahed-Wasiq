"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Zap, Chrome, Check } from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const password = watch("password", "");
  const passwordRules = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "A lowercase letter", valid: /[a-z]/.test(password) },
    { label: "An uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "A number", valid: /\d/.test(password) },
  ];

  const onSubmit = async (data: RegisterInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerError(json.error ?? "Registration failed");
        return;
      }

      // Auto-login after registration
      const signInResult = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (signInResult?.ok) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="text-lg font-bold text-white">Flowspace</span>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Start your free trial — no credit card required.
        </p>
      </div>

      {/* Google OAuth */}
      <Button
        variant="outline"
        className="w-full mb-6"
        onClick={handleGoogleSignIn}
        isLoading={googleLoading}
        type="button"
      >
        <Chrome className="h-4 w-4" />
        Continue with Google
      </Button>

      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-zinc-800" />
        <span className="text-xs text-zinc-500">or continue with email</span>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      {/* Error */}
      {serverError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          {serverError}
        </motion.div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Full name"
          type="text"
          placeholder="Jane Doe"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <div>
          <Input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />
          {/* Password strength indicators */}
          {password.length > 0 && (
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {passwordRules.map(({ label, valid }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div
                    className={`h-3.5 w-3.5 rounded-full flex items-center justify-center transition-all ${
                      valid ? "bg-emerald-500" : "bg-zinc-700"
                    }`}
                  >
                    {valid && <Check className="h-2 w-2 text-white" />}
                  </div>
                  <span className={`text-xs transition-colors ${valid ? "text-zinc-300" : "text-zinc-600"}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <Input
          label="Confirm password"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          className="w-full mt-2"
          isLoading={isSubmitting}
        >
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          Sign in
        </Link>
      </p>

      <p className="mt-3 text-center text-xs text-zinc-600">
        By signing up you agree to our{" "}
        <Link href="#" className="text-zinc-500 hover:text-zinc-400 underline">Terms</Link> and{" "}
        <Link href="#" className="text-zinc-500 hover:text-zinc-400 underline">Privacy Policy</Link>.
      </p>
    </motion.div>
  );
}
