import mongoose, { Mongoose } from "mongoose";

declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}

global.mongoose ||= {
  conn: null,
  promise: null,
};

export async function dbConnect(): Promise<Mongoose> {
  try {
    if (global.mongoose.conn) {
      console.log("Connected from previous database");
      return global.mongoose.conn;
    }
    
    const conString = process.env.MONGODB_URI as string;
    if (!conString) throw new Error("MONGODB_URI is not defined in .env");
    
    const promise = mongoose.connect(conString, {
      autoIndex: true,
    });
    
    global.mongoose = {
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
  if (!global.mongoose.conn) return;
  
  await mongoose.disconnect();
  global.mongoose.conn = null;
  global.mongoose.promise = null;
  console.log("Disconnected from MongoDB");
};