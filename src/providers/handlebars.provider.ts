import Handlebars from "handlebars";
import { resolve } from "node:path";
import { AppError } from "../utils/app-error.js";
import { readFile } from "node:fs/promises";
import { clientConfig } from "../config/client.config.js";

const TEMPLATE_DIR = resolve(process.cwd(), "client", "templates");

export const renderTemplate = async (
  templateName: string,
  data: Record<string, unknown> = {},
): Promise<string> => {
  if (!/^[a-zA-Z0-9_-]+$/.test(templateName)) {
    throw new AppError("Invalid template name", 400);
  }

  const templatePath = resolve(TEMPLATE_DIR, `${templateName}.hbs`);
  let source: string;

  try {
    source = await readFile(templatePath, "utf-8");
  } catch (error: unknown) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new AppError("Email template not found", 404);
    }
    throw error;
  }

  const template = Handlebars.compile(source);

  return template({
    ...clientConfig,
    data,
  });
};
