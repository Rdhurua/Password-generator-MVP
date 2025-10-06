import mongoose, { Schema, models } from "mongoose";

const vaultDataSchema = new Schema({
  userId: String,
  data: String,
  createdAt: { type: Date, default: Date.now }
});

export const VaultData = models.VaultItem || mongoose.model("VaultData", vaultDataSchema);
