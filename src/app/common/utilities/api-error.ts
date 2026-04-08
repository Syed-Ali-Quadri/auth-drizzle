class ApiError extends Error {
    status: number;
    constructor(statusCode: number, message: string) {
        super(message);
        this.status = statusCode;
        Error.captureStackTrace(this, this.constructor);
    }

    static badRequest(message = "Bad request") {
        return new ApiError(400, message);
    }

    static unauthorized(message = "Unauthorized") {
        return new ApiError(401, message);
    }
    static conflict(message = "Conflict") {
        return new ApiError(409, message);
    }
    static forbidden(message = "forbidden") {
        return new ApiError(412, message);
    }
    static notfound(message = "notfound") {
        return new ApiError(404, message);
    }
    static internalServerError(message = "Internal server error") {
        return new ApiError(500, message);
    }
}

export default ApiError;