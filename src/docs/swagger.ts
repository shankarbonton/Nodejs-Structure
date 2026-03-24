import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Node API",
            version: "1.0.0",
            description: "API documentation for your project",
        },
        servers: [
            {
                url: "http://localhost:5000",
            },
        ],
    },
    apis: ["./src/routes/userRoutes.ts", "./src/routes/auditRoutes.ts"] // scan routes
};

export const swaggerSpec = swaggerJsdoc(options);