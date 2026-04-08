import type { NextFunction, Response, Request } from "express"
import { verifyAccessToken } from "./auth.utilities";
import ApiError from "../../common/utilities/api-error";
import db from "../../../db";
import { users } from "../../../db/schema";
import { eq } from "drizzle-orm";

export function isLoggedIn(req: Request, res: Response, next: NextFunction) {
    const header = req.headers['authorization']
    if (!header) next()

    if (!header?.startsWith('Bearer')) {
        return ApiError.badRequest("authorization header must start with Bearer")
    }

    const token = header.split(' ')[1]

    if (!token) {
        return ApiError.badRequest("authorization header must start with Bearer and followed by token");
    }

    const user = verifyAccessToken(token)

    if(!user) {
        throw ApiError.unauthorized("Unauthorized request...");
    }

    //@ts-ignore
    req.user = user

    //@ts-ignore
    if (!req.user) {
        return ApiError.unauthorized("Authentication Required")
    }

    next()
}

export function isAuthorized(...roles: [string]) {
    return async (req: Request, res: Response, next: NextFunction) => {
        //@ts-ignore
        const userId = req.user?.id;

        const [user] = await db.select().from(users).where(eq(users.id, userId));

        if(!user) throw ApiError.unauthorized("Unauthorized request...");

        if(!user.role) {
            throw ApiError.forbidden("You cannot access...");
        }

        const authorizedRoles = roles;

        if(!authorizedRoles.includes(user.role)) throw ApiError.unauthorized("You do not have permission to access...")
        
        return next();
    }
}

export async function isVerified(req: Request, res: Response, next: NextFunction) {
    // @ts-ignore
    const {id} = req.user;

    const [user] = await db.select().from(users).where(eq(users.id, id));

    if(!user) throw ApiError.unauthorized("Unauthorized request...");

    if(!user.emailVerified) throw ApiError.unauthorized("Email is not verified...");

    return next();
}
