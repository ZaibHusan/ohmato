import jwt from "jsonwebtoken";

export const adminAuth = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access",
        });
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if (decodedToken.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Forbidden",
            });
        }

        req.admin = decodedToken;
        return next();
    } catch {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access",
        });
    }
}; 