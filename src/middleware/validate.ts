import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export const validate =
    (schema: ZodSchema<any>) =>
        (req: Request, res: Response, next: NextFunction) => {
            try {
                // Validate request
                schema.parse({
                    body: req.body,
                    query: req.query,
                    params: req.params,
                });

                next();
            } catch (error) {
                if (error instanceof ZodError) {
                    return res.status(400).json({
                        success: false,
                        message: "Validation failed",
                        errors: (error as any).issues.map((err: any) => ({
                            field: err.path.join("."),
                            message: err.message,
                        })),
                    });
                }

                return res.status(500).json({
                    success: false,
                    message: "Internal validation error",
                });
            }
        };