"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react";

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isWarning = toast.type === "warning";
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-xl bg-[#111625]/95 border border-[#252D40] shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-200 transition-all"
            style={{
              borderColor: isSuccess ? "rgba(52, 211, 153, 0.4)" : isWarning ? "rgba(251, 191, 36, 0.4)" : isError ? "rgba(251, 113, 133, 0.4)" : "rgba(34, 211, 238, 0.4)",
            }}
          >
            <div className="shrink-0 mt-0.5">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-[#34D399]" />}
              {isWarning && <AlertTriangle className="w-5 h-5 text-[#FBBF24]" />}
              {isError && <AlertCircle className="w-5 h-5 text-[#FB7185]" />}
              {!isSuccess && !isWarning && !isError && <Info className="w-5 h-5 text-[#22D3EE]" />}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-[#F8FAFC] tracking-tight">{toast.title}</h4>
              <p className="text-xs text-[#9299AD] mt-0.5 leading-relaxed">{toast.description}</p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-[#9299AD] hover:text-[#F8FAFC] p-1 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
