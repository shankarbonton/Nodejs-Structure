import { pgTable, uuid, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }),
    email: varchar("email", { length: 100 }).unique(),
    password: varchar("password", { length: 255 })

});

export const auditLog = pgTable("audit_log", {
    id: uuid("id").primaryKey().defaultRandom(),
    type: varchar("type", { length: 50 }).notNull(),
    module: varchar("module", { length: 100 }).notNull(),
    action: varchar("action", { length: 255 }).notNull(),
    description: varchar("description", { length: 500 }),
    resource: varchar("resource", { length: 255 }),
    resourceId: varchar("resource_id", { length: 100 }),
    createdById: varchar("created_by_id", { length: 100 }),
    userEmail: varchar("user_email", { length: 100 }),
    ip: varchar("ip", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    success: boolean("success").notNull(),
    errorMessage: varchar("error_message", { length: 500 }),
    responseTime: integer("response_time"), // milliseconds
    createdAt: timestamp("created_at").defaultNow().notNull(),
});