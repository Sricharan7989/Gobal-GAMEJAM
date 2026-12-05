import express from "express";
import rateLimit from "express-rate-limit";
import { registrationSchema } from "./registration/validation.js";
export function createApp() {
    const app = express();
    app.disable("x-powered-by");
    app.use(express.json({ limit: "16kb" }));
    app.use(rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        standardHeaders: "draft-8",
        legacyHeaders: false,
    }));
    app.get("/health", (_request, response) => {
        response.json({ ok: true });
    });
    app.post("/api/registrations", (request, response) => {
        const result = registrationSchema.safeParse(request.body);
        if (!result.success) {
            response.status(400).json({ error: "Invalid registration details" });
            return;
        }
        response.status(501).json({ error: "Registration storage is not configured" });
    });
    return app;
}
