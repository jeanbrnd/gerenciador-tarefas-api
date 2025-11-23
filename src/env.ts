import z from "zod";

import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
     PORT: z.number().optional(),
     DATABASE_URL: z.string({ error: "Database url is required" }).min(1)
});

const env = envSchema.parse(process.env);

export default env;