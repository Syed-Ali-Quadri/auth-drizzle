import type { Request, Response, NextFunction } from "express"
import { ZodObject } from "zod/v4";
import ApiError from "../utilities/api-error";

const validate = function (DtoClass: any, type: "body" | "query" | "params") {
    return async (req: Request, res: Response, next: NextFunction) => {
        const { error, data } = await DtoClass.safeParseAsync(req[type]);
        if (error) {
            next(ApiError.badRequest(error.message))
        }
        if(type == "body") req.body = data;
        next();
    }
}

export default validate;