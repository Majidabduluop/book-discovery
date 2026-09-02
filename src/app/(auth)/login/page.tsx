"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit } = useForm<LoginForm>();
  const router = useRouter();

  async function submit(values: LoginForm) {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      console.error("Login failed:", error.message);
      return;
    }

    console.log("Login successful:", data);
    router.push("/protected/admin");
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-950 p-6 text-white">
      <div className="absolute left-[-100px] top-[-100px] h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-100px] h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

      <Card className="relative z-10 w-full max-w-md border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur-xl">
        <CardHeader className="space-y-3 text-center">
          <CardTitle className="text-2xl font-bold">
            Welcome back
          </CardTitle>

          <CardDescription className="text-slate-400">
            Login to continue to Book Discovery
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(submit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">
                Email
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="h-11 border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/20"
                {...register("email")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-200">
                Password
              </Label>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="h-11 border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/20"
                {...register("password")}
              />
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-blue-600 font-medium text-white transition hover:bg-blue-500"
            >
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-blue-300 transition hover:text-blue-200 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}