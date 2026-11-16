"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  Building2, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Bot, 
  TrendingUp, 
  KeyRound,
  X,
  CreditCard,
  Zap,
  Check
} from "lucide-react";

export function LoginPage() {
  const { login, register, teamMembers, addToast } = useApp();

  const [authMode, setAuthMode] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState("meera.sen@collectiq.fin");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Registration state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regWorkspace, setRegWorkspace] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // Forgot password modal state
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      addToast("Email Required", "Please enter your work email address.", "warning");
      return;
    }

    setIsLoading(true);
    // Simulate brief network authentication roundtrip
    setTimeout(async () => {
      await login(email, password, rememberMe);
      setIsLoading(false);
    }, 600);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regWorkspace.trim()) {
      addToast("Missing Fields", "Please complete all registration fields.", "warning");
      return;
    }

    setIsLoading(true);
    setTimeout(async () => {
      await register(regName, regEmail, regWorkspace, "Owner");
      setIsLoading(false);
    }, 600);
  };

  const handleQuickDemoLogin = async (memberEmail: string) => {
    setEmail(memberEmail);
    setPassword("password123");
    setIsLoading(true);
    setTimeout(async () => {
      await login(memberEmail, "password123", true);
      setIsLoading(false);
    }, 400);
  };

  const handleSendResetLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail || !forgotEmail.includes("@")) {
      addToast("Valid Email Required", "Please enter a valid work email address.", "warning");
      return;
    }
    setIsForgotPasswordOpen(false);
    addToast(
      "Password Reset Link Dispatched",
      `A secure password reset link has been dispatched to ${forgotEmail}.`,
      "info"
    );
    setForgotEmail("");
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] flex flex-col justify-between relative overflow-hidden select-none">
      {/* Background Aurora Ambient Lights */}
      <div className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#8B5CF6]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[650px] h-[650px] bg-[#22D3EE]/12 rounded-full blur-[180px] pointer-events-none" />

      {/* Top Brand Nav */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#22D3EE] flex items-center justify-center shadow-glow-violet">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-2xl tracking-tight text-[#F8FAFC] flex items-center gap-2">
              Collect<span className="text-[#22D3EE]">IQ</span>
              <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#8B5CF6]/25 text-[#A78BFA] border border-[#8B5CF6]/40">
                AI Fintech
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm text-[#9299AD]">
          <span className="hidden sm:inline">Protected by SOC-2 Type II & 256-bit AES</span>
          <ShieldCheck className="w-5 h-5 text-[#34D399]" />
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Product Value Proposition & Agentic Telemetry */}
          <div className="lg:col-span-6 space-y-7 hidden lg:block pr-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151C2D] border border-[#252D40] text-xs font-semibold text-[#22D3EE]">
              <Zap className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>Next-Gen Autonomous Accounts Receivable Operating System</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
              Autonomous collections intelligence for modern finance teams.
            </h1>

            <p className="text-base text-[#9299AD] leading-relaxed">
              Eliminate manual spreadsheet chasing. CollectIQ unifies real-time ledger sync, 
              explainable counterparty risk calibration, and 3-tone AI reminders with strict human approval gates.
            </p>

            {/* 6-Stage Autonomous Pipeline Visualization */}
            <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40] space-y-3.5">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9299AD]">
                <span className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Agentic Collections Pipeline</span>
                </span>
                <span className="text-[#34D399]">Active · Heuristic v2.4</span>
              </div>

              <div className="grid grid-cols-6 gap-1.5 text-center">
                {[
                  { name: "DETECT", desc: "Ledger", color: "text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30" },
                  { name: "ASSESS", desc: "Risk", color: "text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30" },
                  { name: "DRAFT", desc: "3-Tone", color: "text-[#A78BFA] bg-[#A78BFA]/10 border-[#A78BFA]/30" },
                  { name: "APPROVE", desc: "Gate", color: "text-[#FBBF24] bg-[#FBBF24]/10 border-[#FBBF24]/30" },
                  { name: "SEND", desc: "Relay", color: "text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30" },
                  { name: "LOG", desc: "Audit", color: "text-[#CBD5E1] bg-[#CBD5E1]/10 border-[#CBD5E1]/30" },
                ].map((st, i) => (
                  <div key={i} className={`p-2 rounded-xl border text-[11px] font-bold ${st.color}`}>
                    <div>{st.name}</div>
                    <div className="text-[9px] opacity-80 mt-0.5">{st.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Telemetry Bento Badges */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#111625] border border-[#252D40]">
                <div className="text-xs text-[#9299AD] font-medium">Portfolio Monitored</div>
                <div className="text-xl font-bold font-mono text-[#F8FAFC] mt-0.5">₹24,80,000</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111625] border border-[#252D40]">
                <div className="text-xs text-[#9299AD] font-medium">Days Sales Out (DSO)</div>
                <div className="text-xl font-bold font-mono text-[#34D399] mt-0.5">32 Days</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111625] border border-[#252D40]">
                <div className="text-xs text-[#9299AD] font-medium">Effectiveness (CEI)</div>
                <div className="text-xl font-bold font-mono text-[#22D3EE] mt-0.5">88.4%</div>
              </div>
            </div>
          </div>

          {/* Right Column: Sign In / Register Card */}
          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            <div className="bg-[#111625]/90 border border-[#252D40] rounded-3xl p-8 shadow-2xl backdrop-blur-2xl space-y-6">
              
              {/* Card Header & Tab Switcher */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex rounded-xl bg-[#151C2D] p-1 border border-[#252D40]">
                    <button
                      type="button"
                      onClick={() => setAuthMode("signin")}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                        authMode === "signin"
                          ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md"
                          : "text-[#9299AD] hover:text-[#F8FAFC]"
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode("register")}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                        authMode === "register"
                          ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md"
                          : "text-[#9299AD] hover:text-[#F8FAFC]"
                      }`}
                    >
                      New Workspace
                    </button>
                  </div>

                  <span className="text-xs font-mono text-[#34D399] bg-[#34D399]/10 px-2.5 py-1 rounded-full border border-[#34D399]/30">
                    Live Demo
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold text-[#F8FAFC]">
                  {authMode === "signin" ? "Welcome back to CollectIQ" : "Create your finance workspace"}
                </h2>
                <p className="text-sm text-[#9299AD] mt-1">
                  {authMode === "signin" 
                    ? "Enter your credentials or choose a quick demo persona below."
                    : "Set up enterprise autonomous accounts receivable for your team."}
                </p>
              </div>

              {/* Sign In Form */}
              {authMode === "signin" ? (
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Work Email Address
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.fin"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsForgotPasswordOpen(true)}
                        className="text-xs text-[#22D3EE] hover:underline font-semibold"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <Lock className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-11 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 text-[#9299AD] hover:text-[#F8FAFC] transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-[#9299AD] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-[#252D40] bg-[#151C2D] text-[#8B5CF6] focus:ring-[#8B5CF6]"
                      />
                      <span>Remember this device</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] text-white text-base font-bold shadow-glow-violet transition-all active:scale-98 disabled:opacity-70"
                  >
                    {isLoading ? (
                      <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Sign In to Dashboard</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Registration / Workspace Form */
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Vikramaditya Rao"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Work Email
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Workspace / Organization Name
                    </label>
                    <div className="relative flex items-center">
                      <Building2 className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        value={regWorkspace}
                        onChange={(e) => setRegWorkspace(e.target.value)}
                        placeholder="e.g. Acme FinTech Corp"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-5 h-5 text-[#9299AD] absolute left-3.5 pointer-events-none" />
                      <input
                        type="password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Create strong password"
                        required
                        className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-11 pr-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] hover:from-[#06B6D4] text-[#080B14] text-base font-extrabold shadow-glow-cyan transition-all active:scale-98"
                  >
                    {isLoading ? (
                      <span className="inline-block w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Initialize Workspace</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* 1-Click Quick Demo Login Section */}
              <div className="pt-2 border-t border-[#252D40]/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold text-[#9299AD] tracking-wider">
                    Instant Demo Login (Choose Persona)
                  </span>
                  <span className="text-xs text-[#8B5CF6] font-medium">1-Click</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {teamMembers.map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => handleQuickDemoLogin(member.email)}
                      className="p-2.5 rounded-xl bg-[#151C2D] hover:bg-[#1E2638] border border-[#252D40] hover:border-[#8B5CF6]/50 text-left transition-all group flex items-center gap-2.5"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0 border border-[#8B5CF6]/30 group-hover:scale-105 transition-transform"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#F8FAFC] truncate group-hover:text-[#22D3EE] transition-colors">
                          {member.name.split(" ")[0]}
                        </div>
                        <div className="text-[10px] text-[#A78BFA] font-medium truncate">
                          {member.role}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 border-t border-[#1E2638]/70 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-2">
        <div>
          © 2026 CollectIQ Technologies Inc. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-[#9299AD] cursor-pointer">Security Whitepaper</span>
          <span>•</span>
          <span className="hover:text-[#9299AD] cursor-pointer">API Docs</span>
          <span>•</span>
          <span className="hover:text-[#9299AD] cursor-pointer">Privacy & GDPR</span>
        </div>
      </footer>

      {/* Forgot Password Modal */}
      {isForgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#252D40] pb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#22D3EE]" />
                <h3 className="text-lg font-bold text-[#F8FAFC]">Reset Password</h3>
              </div>
              <button
                onClick={() => setIsForgotPasswordOpen(false)}
                className="p-1 rounded-lg text-[#9299AD] hover:text-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#9299AD]">
              Enter the verified work email linked to your CollectIQ workspace to receive cryptographic reset instructions.
            </p>

            <form onSubmit={handleSendResetLink} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold text-[#9299AD] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="e.g. meera.sen@collectiq.fin"
                  required
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsForgotPasswordOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-sm font-bold text-white shadow-glow-violet"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
