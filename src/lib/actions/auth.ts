'use server';
import {auth, signIn, signOut} from "@/auth";

export const loginGithub = async () => {
  await signIn('github', {
      redirectTo: '/dashboard',
    }
  );
}

export const loginGoogle = async () => {
  await signIn('google', {
      redirectTo: '/dashboard',
    }
  );
}

export const getUser = async () => {
  const session = await auth();
  if (!session) throw new Error('Not authenticated');
  return session.user;
}

export const logout = async () => {
  await signOut({redirectTo: "/"});
}

