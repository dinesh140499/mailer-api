import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";

const clientConfigSchema = z.object({
  company: z.object({
    name: z.string().min(1),
    website: z.string().url(),
    email: z.string().email(),
    phone: z.string(),
    address: z.string(),
  }),
  branding: z.object({
    logo: z.string(),
    primaryColor: z.string(),
    secondaryColor: z.string(),
  }),
});

const configPath = resolve(process.cwd(), "client", "client.config.json");

const configData = JSON.parse(readFileSync(configPath, "utf-8"));

export const clientConfig = clientConfigSchema.parse(configData);

export type ClientConfig = z.infer<typeof clientConfigSchema>;
