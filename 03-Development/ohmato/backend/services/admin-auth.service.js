const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export const verifying = ({ email, password }) => {
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
        throw new Error("Admin credentials are not configured");
    }

    return (
        email.trim().toLowerCase() === ADMIN_EMAIL &&
        password === ADMIN_PASSWORD
    );
};