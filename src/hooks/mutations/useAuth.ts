import { api } from "@/api/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "@/queries/auth";
import { useRouter } from "expo-router";

export function useSignInWithOtp() {
  const router = useRouter();

  return useMutation({
    mutationFn: (email: string) => api.auth.signInWithOtp(email),
    onSuccess: (_, email) => {
      router.push({
        pathname: "/(auth)/otp",
        params: { email },
      });
    },
  });
}

export function useVerifyOtp() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, token }: { email: string; token: string }) =>
      api.auth.verifyOtp(email, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.user() });
      router.dismiss();
    },
  });
}

export function useSignOut() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.auth.signOut(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      router.replace("/(public)");
    },
  });
}
