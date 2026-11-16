import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as Indian Rupee (INR) currency or specified currency
 * e.g. 2480000 -> ₹24,80,000
 */
export function formatCurrency(amount: number, currency: string = "INR"): string {
  if (currency === "INR") {
    // Format according to Indian Numbering System (Lakhs and Crores)
    const isNegative = amount < 0;
    const absVal = Math.abs(amount);
    const parts = absVal.toFixed(0).split(".");
    let integerPart = parts[0];
    
    let lastThree = integerPart.substring(integerPart.length - 3);
    const otherNumbers = integerPart.substring(0, integerPart.length - 3);
    if (otherNumbers !== "") {
      lastThree = "," + lastThree;
    }
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return `${isNegative ? "-" : ""}₹${formatted}`;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format date nicely e.g. "12 Oct 2026"
 */
export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

/**
 * Calculate days overdue from due date string
 */
export function getDaysOverdue(dueDate: string): number {
  const due = new Date(dueDate);
  const now = new Date("2026-11-02"); // Consistent reporting anchor
  const diffTime = now.getTime() - due.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
