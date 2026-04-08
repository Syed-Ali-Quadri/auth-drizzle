import { z } from "zod";

class BaseDto {
    protected static schema = z.object({});

    public static async safeParseAsync(data: any) {
        return await this.schema.safeParseAsync(data);
    }

    public static safeParse(data: any) {
        return this.schema.safeParse(data);
    }
}

export default BaseDto;