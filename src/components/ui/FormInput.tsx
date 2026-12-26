import React from "react";
import { useFormContext, Controller, FieldValues, Path } from "react-hook-form";
import { Input } from "./Input";
import { TextInputProps, View, Text } from "react-native";
import { cn } from "@/utils";

interface FormInputProps<T extends FieldValues>
  extends Omit<TextInputProps, "value" | "onChangeText" | "onBlur"> {
  name: Path<T>;
  label?: string;
  className?: string;
}

export function FormInput<T extends FieldValues>({
  name,
  label,
  className,
  ...props
}: FormInputProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View className={cn("w-full gap-1.5", className)}>
          {label && (
            <Text className="text-sm font-medium leading-none text-foreground">
              {label}
            </Text>
          )}
          <Input
            {...props}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value as string}
            hasError={!!error}
          />
          {error && (
            <Text className="text-sm font-medium text-destructive">
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
