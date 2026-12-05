"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    const supabase = createClient();

    if (isSignup) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setError(error.message);
      else setMessage("Check your email to confirm your account.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else router.push("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#cdbfa9] bg-[#fbf8f0] p-5 sm:p-8">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6">
            <LogoMark size={36} />
            Amex Technology
          </Link>
          <h1 className="text-2xl font-bold mt-4">{isSignup ? "Create Account" : "Welcome Back"}</h1>
          <p className="text-[#111111] text-sm mt-1">
            {isSignup ? "Sign up to track your orders" : "Sign in to your dashboard"}
          </p>
        </div>

        <form onSubmit={handle} className="bg-white border border-[#dadcd1] rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="text-sm text-[#111111] mb-1.5 block">Email</label>
            <input
              id="login-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-white border border-[#dadcd1] rounded-lg px-3 py-2.5 text-base text-[#111111] placeholder:text-[#111111] focus:outline-none focus:border-[#9a722a]/50 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="text-sm text-[#111111] mb-1.5 block">Password</label>
            <div className="relative">
              <input
                id="login-password"
                required
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-[#dadcd1] rounded-lg px-3 py-2.5 pr-10 text-base text-[#111111] placeholder:text-[#111111] focus:outline-none focus:border-[#9a722a]/50 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#111111] hover:text-[#111111]"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}
          {message && <p className="text-sm text-[#7A5807]">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #9a722a 0%, #9C7208 100%)" }}
          >
            {loading ? "Please wait..." : isSignup ? "Create Account" : "Sign In"}
          </button>

          <p className="text-center text-sm text-[#111111]">
            {isSignup ? "Already have an account?" : "No account yet?"}{" "}
            <button
              type="button"
              onClick={() => { setIsSignup(!isSignup); setError(""); setMessage(""); }}
              className="text-[#7A5807] hover:underline"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
