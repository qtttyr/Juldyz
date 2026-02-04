import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star, Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import Input from "../ui/Input";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/galaxy");
    } catch (err) {
      // Error is handled by useAuth hook
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Glass Card Container */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500/20 via-pink-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-50"></div>
        <div className="relative">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500/30 to-pink-500/30 mb-6 relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-500/50 to-pink-500/50 blur-xl"></div>
              <Star className="w-10 h-10 text-yellow-300 fill-yellow-400/60 relative z-10 drop-shadow-[0_0_10px_rgba(255,215,102,0.8)]" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-3 bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-white/70 text-lg">
              Continue your journey of kindness
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/20 backdrop-blur-sm border border-red-500/30 text-red-200 text-sm">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white/90">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-yellow-500/50 focus:ring-yellow-500/30 backdrop-blur-sm"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-white/90">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-12 pr-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-yellow-500/50 focus:ring-yellow-500/30 backdrop-blur-sm"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-10"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full gap-2 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 hover:from-yellow-400 hover:via-pink-400 hover:to-purple-400 text-white border-0 shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all duration-300 relative overflow-hidden group"
              disabled={isLoading}
              size="lg"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
              {isLoading ? (
                <>
                  <Sparkles className="w-5 h-5 animate-pulse relative z-10" />
                  <span className="relative z-10">Signing in...</span>
                </>
              ) : (
                <>
                  <Star className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Sign In</span>
                </>
              )}
            </Button>
          </form>

          {/* Footer Links */}
          <div className="mt-8 text-center">
            <p className="text-sm text-white/70">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-yellow-300 hover:text-yellow-200 font-medium transition-colors underline decoration-yellow-300/50 hover:decoration-yellow-200"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

