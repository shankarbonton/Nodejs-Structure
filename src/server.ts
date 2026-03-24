import express from "express";
import dotenv from "dotenv";
import { auditMiddleware } from "./middleware/auditMiddleware";
import userRoutes from "./routes/userRoutes";
// import { setupSwagger } from "./docs/swagger";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
dotenv.config();

const app = express();

app.use(express.json());

app.use(auditMiddleware); // MUST be before routes
app.use("/api", userRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});