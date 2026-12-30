import { randomUUID } from "node:crypto";
import { testService } from "../services/test.services.js";

export const testController = (req, res) => {
  const data = testService(req.validatedBody);

  const guestId = req.cookies.guestId || randomUUID();

  res.cookie("guestId", guestId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    data,
  });
};

export const guestController = (req, res) => {
  res.status(200).json({
    success: true,
    guestId: req.cookies.guestId || null,
  });
};