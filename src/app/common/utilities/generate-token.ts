import { createHash, randomBytes } from "node:crypto";

function generateToken(input="") {
    const salt = randomBytes(64).toString("hex");
    const hash = createHash("sha256").update(input + salt).digest("hex");
    return { hash, salt };
};

export default generateToken;