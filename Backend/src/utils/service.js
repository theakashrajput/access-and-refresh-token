import bcrypt from 'bcrypt';
import envData from '../../Config/env.config.js';
import jwt from 'jsonwebtoken';


export const hashPassword = async (password, saltRounds = 10) => {
    return await bcrypt.hash(password, saltRounds);
}

export const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
}

export const createTokens = (payload) => {
    const accessToken = jwt.sign(payload, envData.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, envData.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
}

export const verifyToken = (token, tokenType) => {
    const jwt_secret = tokenType === "access" ? envData.ACCESS_TOKEN_SECRET : envData.REFRESH_TOKEN_SECRET;
    return jwt.verify(token, jwt_secret);
}