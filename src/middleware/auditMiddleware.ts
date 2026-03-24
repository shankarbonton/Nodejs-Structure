// import { Request, Response, NextFunction } from "express";

// export const auditMiddleware = (req: Request, res: Response, next: NextFunction) => {
//     const startTime = Date.now();

//     // Capture request details
//     const requestData = {
//         method: req.method,
//         url: req.originalUrl,
//         ip: req.ip,
//         userAgent: req.headers["user-agent"],
//         userId: (req as any).user?.id || null, // from JWT
//         body: req.body,
//     };

//     // After response is sent
//     res.on("finish", () => {
//         const duration = Date.now() - startTime;

//         const logData = {
//             ...requestData,
//             statusCode: res.statusCode,
//             duration: `${duration}ms`,
//             timestamp: new Date().toISOString(),
//         };

//         console.log("AUDIT LOG:", JSON.stringify(logData, null, 2));

//         // 👉 Optional: Save to DB here
//         // await db.insert(auditLog).values({...})
//     });

//     next();
// };
import { Request, Response, NextFunction, response } from "express";
import { db } from "../config/db";
import { auditLog } from "../db/schema";
import fs from "fs";
import path from "path";

// log file path
const logFilePath = path.join(__dirname, "../../logs/audit.log");

export const auditMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const startTime = Date.now();

    const originalJson = res.json.bind(res); // ✅ bind to avoid context issue

    res.json = (body: any) => {
        const duration = Date.now() - startTime;

        const auditData = {
            type: req.method,
            module: req.baseUrl || "UNKNOWN",
            action: `${req.method} ${req.originalUrl}`,
            description: `API ${req.method} ${req.originalUrl}`,
            // response: req.response,
            resource: req.originalUrl,
            resourceId: (req.params?.id as string) || null,
            createdById: (req as any).user?.id || null,
            userEmail: (req as any).user?.email || null,
            ip: req.ip,
            userAgent: req.headers["user-agent"],
            success: res.statusCode < 400,
            errorMessage: res.statusCode >= 400 ? body?.message : null,
            responseTime: duration,
        };

        // Save to DB (async - non-blocking)
        db.insert(auditLog).values(auditData).catch((err) => {
            console.error("Audit DB failed:", err);
        });

        //  Save to FILE (backup if DB fails)
        try {
            const fileLog = {
                ...auditData,
                timestamp: new Date().toISOString(),
                requestBody: req.body,
                requestQuery: req.query,
                requestParams: req.params,
                responseBody: body,
                headers: req.headers,
            };

            fs.appendFileSync(logFilePath, JSON.stringify(fileLog) + "\n");
        } catch (err) {
            console.error("Audit file failed:", err);
        }

        //  Response audit
        const auditResponse = {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            userId: (req as any).user?.id || null,
            ip: req.ip,
            duration: `${duration}ms`,
            timestamp: new Date().toISOString(),
        };

        return originalJson({
            ...body,
            audit: auditResponse,
        });
    };

    next();
};