import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { db } from '../config/db';
import { users } from '../db/schema';

const logFilePath = path.join(__dirname, '../../logs/audit.log');

async function recoverDatabase() {
    console.log("Starting database recovery from audit log...");
    let recoveredCount = 0;

    if (!fs.existsSync(logFilePath)) {
        console.error("Audit log file not found at:", logFilePath);
        process.exit(1);
    }

    const fileStream = fs.createReadStream(logFilePath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    for await (const line of rl) {
        if (!line.trim()) continue;

        try {
            const logEntry = JSON.parse(line);

            // Only recover successful POST requests to the users API
            if (logEntry.success && logEntry.type === 'POST' && logEntry.action.includes('/users')) {
                const responseData = logEntry.responseBody;

                // Drizzle responseBody usually comes as an array with the newly created user object in it
                if (Array.isArray(responseData) && responseData.length > 0) {
                    const user = responseData[0];
                    if (user && user.id && user.email) {
                        // Re-insert the user into your Drizzle DB
                        await db.insert(users).values({
                            id: user.id,
                            name: user.name,
                            email: user.email,
                            password: user.password
                        }).onConflictDoNothing(); // Automatically ignores inserting if UUID or email already exists

                        console.log(`Recovered User: ${user.email} (ID: ${user.id})`);
                        recoveredCount++;
                    }
                }
            }
        } catch (err) {
            // Silently ignore individual parse errors so we can continue recovering other rows
        }
    }

    console.log(`\nRecovery complete! Successfully processed ${recoveredCount} users.`);
    process.exit(0);
}

recoverDatabase().catch((error) => {
    console.error("Unexpected error during recovery:", error);
    process.exit(1);
});
