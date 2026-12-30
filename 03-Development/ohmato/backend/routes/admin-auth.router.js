import express from "express";
import { adminAuthCheck, adminAuthLogin, adminAuthLogout } from "../controllers/admin-auth.controller.js";
import { validate } from "../middleware/validate.js";
import { loginSchema } from "../validators/admin-auth.schema.js";
import { adminAuth } from "../middleware/admin-auth.js";

export const adminAuthRoutes = express.Router();

adminAuthRoutes.post(
    "/login",
    validate(loginSchema),
    adminAuthLogin
);


adminAuthRoutes.post(
    "/logout",
    adminAuth,
    adminAuthLogout
);

adminAuthRoutes.get(
    "/me",
    adminAuth,
    adminAuthCheck
)

