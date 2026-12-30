import jwt from "jsonwebtoken";
import { verifying } from "../services/admin-auth.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
};

export const adminAuthLogin = async (req, res) => {
    const isVerified = await verifying(req.validatedBody);

    if (!isVerified) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });
    }

    const token = jwt.sign(
        { role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d", algorithm: "HS256" }
    );

    res.cookie("token", token, {
        ...cookieOptions,
        maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
        success: true,
        message: "Successfully logged in as admin",
    });
};

export const adminAuthLogout = (req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Successfully logged out",
    });
};

export const adminAuthCheck = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Authorized",
    });
};