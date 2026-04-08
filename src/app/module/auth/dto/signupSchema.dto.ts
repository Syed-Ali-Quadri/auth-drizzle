import { z } from "zod";
import BaseDto from "../../../common/dto/base.dto";


class SignupSchema extends BaseDto {
    protected static schema = z.object({
        firstName: z.string().max(255).min(3).nonempty("first name input should not be empty..."),
        lastName: z.string().max(255).min(3).nullable(),
        email: z.string().email().min(3).max(50),
        password: z.string().max(35).min(6, "Atleast 6 characters are required...")
    })
}

export default SignupSchema;