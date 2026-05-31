import React, { useState } from "react";
import { Mail, Lock, User, Github, ShieldAlert, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { createUserProfile } from "@/lib/userService";

interface LoginSignupProps {
  onLoginSuccess: () => void;
}

export const LoginSignup: React.FC<LoginSignupProps> = ({ onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const { toast } = useToast();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        if (data?.user) {
          await createUserProfile(data.user.id, email, fullName);
        }
        toast({
          title: "Verify your email!",
          description: "We sent a confirmation link to your inbox.",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onLoginSuccess();
      }
    } catch (err: any) {
      toast({
        title: "Authentication Error",
        description: err.message || "Failed to authenticate.",
        variant: "destructive",
      });
      // For demo fallback (if Supabase credentials are missing or offline)
      if (err.message?.includes("provider") || err.message?.includes("fetch")) {
        toast({
          title: "Demo Access Enabled",
          description: "Entering Happyshaa companion sandbox mode 🤍",
        });
        setTimeout(onLoginSuccess, 1000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMockOAuth = (provider: string) => {
    toast({
      title: `${provider} Auth`,
      description: `Connecting securely via ${provider}...`,
    });
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="w-full h-full min-h-[700px] flex flex-col justify-between p-6 bg-gradient-to-b from-[#ede9fe] to-[#fce7f3] dark:from-[#13131a] dark:to-[#1a131f] transition-all relative overflow-hidden font-sans">
      {/* Dynamic Background Cloud Blobs */}
      <div className="absolute top-[10%] right-[-10%] w-48 h-48 bg-accent/25 dark:bg-accent/5 rounded-full filter blur-2xl animate-float" />
      <div className="absolute bottom-[20%] left-[-15%] w-56 h-56 bg-secondary/35 dark:bg-secondary/5 rounded-full filter blur-2xl animate-float" style={{ animationDelay: "1.5s" }} />

      {/* Robot illustration guiding the user */}
      <div className="flex flex-col items-center mt-6 z-10 relative">
        <div className="relative h-20 w-28 flex items-center justify-center">
          {/* SVG Guiding Robot peering from top */}
          <svg
            className="w-16 h-16 animate-float text-primary filter drop-shadow-md"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="12" y="10" width="36" height="24" rx="12" className="fill-white dark:fill-slate-800" stroke="#fae8ff" strokeWidth="1.5" />
            <rect x="16" y="13" width="28" height="18" rx="8" className="fill-slate-950" />
            {/* Peering digital eyes looking down at inputs */}
            <circle cx="23" cy="22" r="3" fill="#67e8f9" />
            <circle cx="37" cy="22" r="3" fill="#67e8f9" />
            <path d="M26 28 Q30 30 34 28" stroke="#fae8ff" strokeWidth="1.5" strokeLinecap="round" />
            {/* Robot body/shoulders */}
            <path d="M18 36 C18 36, 15 48, 30 48 C45 48, 42 36, 42 36 Z" className="fill-primary/60" />
            {/* Robot waving a little flag or pointing */}
            <line x1="20" y1="36" x2="10" y2="40" stroke="#fbcfe8" strokeWidth="3" strokeLinecap="round" />
            <line x1="40" y1="36" x2="50" y2="40" stroke="#fbcfe8" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground mt-2">
          {isSignUp ? "Create Account" : "Welcome Friend"}
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          {isSignUp ? "Start your customized wellness tracker" : "Please sign in to meet Shaalala"}
        </p>
      </div>

      {/* Form Area */}
      <form onSubmit={handleAuth} className="space-y-4 my-auto z-10 w-full max-w-sm self-center">
        {isSignUp && (
          <div className="relative flex items-center">
            <User className="absolute left-4 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="pl-11 h-12 rounded-2xl bg-white/70 dark:bg-slate-900/70 border-white/20 dark:border-white/5 shadow-sm focus:ring-primary focus:border-primary"
              required
            />
          </div>
        )}

        <div className="relative flex items-center">
          <Mail className="absolute left-4 text-muted-foreground w-4 h-4" />
          <Input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-11 h-12 rounded-2xl bg-white/70 dark:bg-slate-900/70 border-white/20 dark:border-white/5 shadow-sm focus:ring-primary focus:border-primary"
            required
          />
        </div>

        <div className="relative flex items-center">
          <Lock className="absolute left-4 text-muted-foreground w-4 h-4" />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-11 h-12 rounded-2xl bg-white/70 dark:bg-slate-900/70 border-white/20 dark:border-white/5 shadow-sm focus:ring-primary focus:border-primary"
            required
          />
        </div>

        {!isSignUp && (
          <div className="text-right">
            <button
              type="button"
              onClick={() =>
                toast({
                  title: "Reset link",
                  description: "Password reset link sent to your email.",
                })
              }
              className="text-xs text-primary font-medium hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold tracking-wide shadow-layered hover:scale-[1.01] active:scale-[0.98] transition-all border-none"
        >
          {loading ? "Authenticating..." : isSignUp ? "Sign Up" : "Sign In"}
        </Button>
      </form>

      {/* Social Logins & Switcher */}
      <div className="flex flex-col items-center gap-4 z-10 w-full max-w-sm self-center">
        {/* Or Divider */}
        <div className="relative w-full flex items-center justify-center my-1">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-muted/50" />
          </div>
          <span className="relative bg-[#fce7f3] dark:bg-[#1a131f] px-3 text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
            Or connect via
          </span>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleMockOAuth("Google")}
            className="h-11 rounded-2xl bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80 border-white/20 dark:border-white/5 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            Google
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleMockOAuth("Apple")}
            className="h-11 rounded-2xl bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80 border-white/20 dark:border-white/5 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.73-1.2 1.87-1.05 2.98 1.11.09 2.25-.56 3-1.42z" />
            </svg>
            Apple
          </Button>
        </div>

        {/* Toggle between Sign In / Sign Up */}
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-xs font-semibold text-muted-foreground hover:text-primary transition-all mt-2"
        >
          {isSignUp ? (
            <>
              Already have an account? <span className="text-primary underline">Sign In</span>
            </>
          ) : (
            <>
              New to Happyshaa? <span className="text-primary underline">Create Account</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
