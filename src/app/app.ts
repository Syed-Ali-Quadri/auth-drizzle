import express from "express";
import type { Express, Request, Response } from "express";
import authRouter from "./module/auth/auth.route";

function createApplication(): Express {
    const app = express();

    app.use(express.json());
    app.use(express.urlencoded({ extended: true, limit: "64kb" }));

    // health route:
    app.get("/api", (req: Request, res: Response) => {

        // TODO: Handle this response using ApiResponse.
        res.status(200).json({
            message: "Server is running",
            success: true,
            timestamp: new Date().toISOString(),
        })
    })

    // routes:
    app.use("/api/auth", authRouter);

    return app;
}

export default createApplication();