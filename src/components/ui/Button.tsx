import React from "react";
import { Text, ActivityIndicator } from "react-native";
import { PressableScale } from "pressto";
import { cn } from "@/utils";
import { withUniwind } from "uniwind";

interface ButtonProps extends React.ComponentProps<typeof PressableScale> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  label: string;
  loading?: boolean;
  className?: string;
}

const StyledPressableScale = withUniwind(PressableScale);

export function Button({
  variant = "primary",
  size = "md",
  label,
  loading = false,
  className,
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "flex-row items-center justify-center rounded-md font-medium";

  const variants = {
    primary: "bg-primary active:opacity-90",
    secondary: "bg-secondary active:opacity-80",
    outline:
      "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    destructive:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  };

  const sizes = {
    sm: "h-9 px-3",
    md: "h-10 px-4 py-2",
    lg: "h-11 px-8",
  };

  const textStyles = {
    primary: "text-primary-foreground",
    secondary: "text-secondary-foreground",
    outline: "text-foreground",
    ghost: "text-foreground",
    destructive: "text-destructive-foreground",
  };

  return (
    <StyledPressableScale
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        disabled || loading ? "opacity-50" : "",
        className
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "white" : "black"} />
      ) : (
        <Text className={cn("text-sm font-semibold", textStyles[variant])}>
          {label}
        </Text>
      )}
    </StyledPressableScale>
  );
}
