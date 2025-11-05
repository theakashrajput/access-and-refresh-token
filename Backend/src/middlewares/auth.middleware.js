import { cookieConfig } from "../../Config/config.js";
import { createTokens, verifyToken } from "../utils/service.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const { accessToken, refreshToken } = req.cookies;
        if (accessToken) {
            try {
                const decoded = verifyToken(accessToken, "access");
                req.user = decoded.id;
                next();
            }
            catch (err) {
                // expired or invalid → move to refresh
            }
        }

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Login required"
            });
        }

        try {
            const decoded = verifyToken(refreshToken);
            req.user = decoded.id;
            const { accessToken: newAccessToken, refreshToken: newRefreshToken } = createTokens({ id: decoded.id });
            res.cookie("accessToken", newAccessToken, cookieConfig);
            res.cookie("refreshToken", newRefreshToken, { ...cookieConfig, maxAge: 7 * 24 * 60 * 60 * 1000 });
            next();
        }
        catch (err) {
            return res.status(401).json({
                success: false,
                message: "Session expired. Login again."
            })
        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: "Auth error" });
    }
}