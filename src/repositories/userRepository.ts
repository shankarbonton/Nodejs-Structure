import { db } from "../config/db";
import { users } from "../db/schema";

export const userRepository = {
    getAll: () => db.select().from(users),

    create: (data: { name: string; email: string }) =>
        db.insert(users).values(data).returning(),






};