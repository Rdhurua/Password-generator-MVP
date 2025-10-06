import mongoose, { Schema, models } from "mongoose";

const userSchema = new Schema({
  email: { type: String, unique: true },
  password: String,
});

export const User = models.User || mongoose.model("User", userSchema);
