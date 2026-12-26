import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// uniwind usually works well with standard tailwind-merge if needed,
// or just clsx. The user requested clsx specifically.
// We'll provide a standard 'cn' utility.

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
