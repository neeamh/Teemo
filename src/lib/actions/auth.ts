"use server";

import { auth, signIn, signOut } from "@/auth";
import { User } from "@/types/user";
import UserModel from "@/models/User";
import { dbConnect } from "@/lib/mongoose";
import { cache } from "react";

export const loginGithub = async (): Promise<void> => {
  await signIn("github", {
    redirectTo: "/courses",
  });
};

export const loginGoogle = async (): Promise<void> => {
  await signIn("google", {
    redirectTo: "/courses",
  });
};

export const getUser = cache(async (): Promise<User> => {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Not authenticated");
  }
  await dbConnect();
  const userEmail = session?.user.email;

  return (await UserModel.findOne({ email: userEmail })) as User;
});

export const logout = async (): Promise<void> => {
  await signOut({ redirectTo: "/" });
};
