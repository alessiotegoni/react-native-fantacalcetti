import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/utils";
import React from "react";
import { TextInput, TextInputProps } from "react-native";

interface InputProps extends TextInputProps {
  hasError?: boolean;
  className?: string;
}

export function Input({ hasError, className = "", ...props }: InputProps) {
  const { muted } = useTheme();

  return (
    <TextInput
      placeholderTextColor={muted}
      className={cn(
        `flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`,
        hasError ? "border-destructive" : "",
        className
      )}
      {...props}
    />
  );
}
