import { z } from "zod";
import BaseDto from "../../../common/dto/base.dto";

class LoginSchema extends BaseDto {
    protected static schema = z.object({
        email: z.string().email().min(3).max(50),
        password: z.string().max(35).min(6, "Atleast 6 characters are required...")
    })
}

export default LoginSchema;