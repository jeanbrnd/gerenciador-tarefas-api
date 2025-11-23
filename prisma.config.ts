
import "dotenv/config";
import path from "node:path";
import { loadEnvFile } from "node:process";
import { defineConfig, env } from "prisma/config";

loadEnvFile(
    process.argv.includes("--dev") 
        ? ".env.dev" // Usage: npx prisma@latest ... -- --dev
        : ".env"
);

export default defineConfig({
    schema: path.join("prisma"),
    migrations: { path: path.join("prisma", "migrations"), seed: `tsx ${path.join("prisma", "seed.ts")}`,},
    datasource: { url: env("DATABASE_URL") }
})