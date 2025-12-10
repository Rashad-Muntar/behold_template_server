import Elysia from "elysia";
import {cors} from "@elysiajs/cors";

export default function createApp() {
    const app = new Elysia();
    app.use(cors());

    app.get("template_health", () => ({ status: "ok" }));
    return app;
}
