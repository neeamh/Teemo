import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github";
import userModel from "@/models/User";
import {dbConnect} from "@/lib/mongoose";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub],
  
  events: {
    async signIn({ user }) {
      await dbConnect();
      const existingUser = await userModel.findOne({ email: user.email });
      if (!existingUser) {
        await userModel.create(user);
        console.log("User created: " + user);
      }
    }
  }
});