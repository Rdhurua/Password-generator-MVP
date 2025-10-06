import { connectDB } from "@/lib/db";
import { VaultData } from "@/models/VaultItem";
import jwt from "jsonwebtoken";
import type { NextApiRequest, NextApiResponse } from "next";

const SECRET = process.env.JWT_SECRET!;

function verifyToken(req: NextApiRequest) {
  const auth = req.headers.authorization;
  if (!auth) return null;
  const token = auth.split(" ")[1];
  try {
    return jwt.verify(token, SECRET) as { id: string };
  } catch {
    return null;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();
  const user = verifyToken(req);
  if (!user) return res.status(401).json({ error: "Unauthorized" });

  if (req.method === "GET") {
    const items = await VaultData.find({ userId: user.id });
    return res.json(items);
  }

  if (req.method === "POST") {
    const { data } = req.body;
    const item = await VaultData.create({ userId: user.id, data });
    return res.json(item);
  }

  res.status(405).end();
}
