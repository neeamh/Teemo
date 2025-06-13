import mongoose, { Mongoose } from "mongoose";

declare global {
  namespace globalThis {
    var mongoose: {
      conn: Mongoose | null;
      promise: Promise<Mongoose> | null;
    };
  }
}

globalThis.mongoose ||= {
  conn: null,
  promise: null,
};

export async function dbConnect(): Promise<Mongoose> {
  try {
    if (globalThis.mongoose.conn) {
      console.log("Connected from previous database");
      return globalThis.mongoose.conn;
    }

    const conString = process.env.MONGODB_URI as string;
    if (!conString) throw new Error("MONGODB_URI is not defined in .env");

    const promise = mongoose.connect(conString, { autoIndex: true });

    globalThis.mongoose = {
      conn: await promise,
      promise,
    };

    console.log("Newly connected to database");
    return await promise;
  } catch (error) {
    console.error("Error connecting to the database:", error);
    throw new Error("Database connection failed");
  }
}

export const disconnect = async (): Promise<void> => {
  if (!globalThis.mongoose.conn) return;

  await mongoose.disconnect();
  globalThis.mongoose.conn = null;
  globalThis.mongoose.promise = null;
  console.log("Disconnected from MongoDB");
};
