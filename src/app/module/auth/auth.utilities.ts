import JWT from "jsonwebtoken"
import { randomBytes, scryptSync } from "node:crypto";

export interface UserTokenPayload {
    id: string
}

const ACCESS_TOKEN = process.env.ACCESS_TOKEN_SECRET_KEY as string;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN_SECRET_KEY as string;

function generateAccessToken(payload: UserTokenPayload) {
    return JWT.sign(payload, ACCESS_TOKEN)
}

function verifyAccessToken(token: string) {
    return JWT.verify(token, ACCESS_TOKEN);
}

function generateRefreshToken(payload: UserTokenPayload) {
    return JWT.sign(payload, REFRESH_TOKEN)
}

function verifyRefreshToken(token: string) {
    return JWT.verify(token, REFRESH_TOKEN);
}

function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");

    return { salt, hash }
}

function verifyPassword(password: string, salt: string, hash: string) {
    const newHash = scryptSync(password, salt, 64).toString("hex");
    return newHash === hash;
}


export {
    generateAccessToken,
    verifyAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    hashPassword,
    verifyPassword
}