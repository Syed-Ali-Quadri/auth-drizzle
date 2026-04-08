import { z } from "zod";

const verifyEmailSchema = z.object({
    verifytoken: z.string().min(1, "Verify token is required..."),
    id: z.string().min(1, "User ID is required...")
})

export default verifyEmailSchema;