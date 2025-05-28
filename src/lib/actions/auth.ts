'use server';

import { auth, signIn, signOut } from "@/auth";
import { User } from "@/types/user";

export const loginGithub = async (): Promise<void> => {
  await signIn("github", {
    callbackUrl: "/dashboard",
  });
};

export const loginGoogle = async (): Promise<void> => {
  await signIn("google", {
    redirectTo: "/dashboard",
  });
};

export const getUser = async (): Promise<User> => {
  const session = await auth();
  
  if (!session?.user) {
    throw new Error("Not authenticated");
  }
  
  return session.user as User;
};

export const logout = async (): Promise<void> => {
  await signOut({ redirectTo: "/" });
};