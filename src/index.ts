import "dotenv/config";
import { createServer } from "node:http"
import createApplication from "./app/app";

const main = function () {
    try {
        const PORT: number = Number(process.env.PORT) || 8080;

        const server = createServer(createApplication);

        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} at ${process.env.NODE_ENV as string} environment...`);
            console.log(`Server is running at http://localhost:${PORT}`)
        });
    } catch (error) {
        // TODO: ApiError handling must have to be done here.
        console.log("Error at starting http server...")
        process.exit(1);
    }
}

main();