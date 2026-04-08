import { Response } from 'express';

class ApiResponse {
    public static ok<T>(res: Response, message: string, data?: T) {
        return res
            .status(200)
            .json({
                success: true,
                message,
                data
            })
    }

    public static created(res: Response, message: string, data: any = null) {
        return res
        .status(201)
        .json({
            success: true,
            message,
            data
        })
    }

    public static noContent(res: Response) {
        return res
        .status(204)
        .send()
    }
}

export default ApiResponse