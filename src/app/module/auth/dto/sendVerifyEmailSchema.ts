import { z } from "zod";

const sendVerifyEmailSchema = z.object({
    email: z.string().email("Invalid email address"),
});

export default sendVerifyEmailSchema;