import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import { ProjectMetadata } from "../prompts/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateProject(targetPath: string, metadata: ProjectMetadata) {
  // Use path relative to the built file in dist/
  const templatePath = path.resolve(__dirname, "../../templates/next-clerk-prisma");
  
  // 1. Copy template files
  await fs.copy(templatePath, targetPath);

  // 2. Placeholder replacement mapping
  const replacements = {
    "{{PROJECT_NAME}}": metadata.projectName,
    "{{OPENAI_API_KEY}}": metadata.openaiKey,
    "{{CLERK_PUBLISHABLE_KEY}}": metadata.clerkPublishableKey,
    "{{CLERK_SECRET_KEY}}": metadata.clerkSecretKey,
  };

  // 3. Process files recursively
  await processDirectory(targetPath, replacements);

  // 4. Specific file handling
  
  // Rename .env.example to .env and populate it
  const envExamplePath = path.join(targetPath, ".env.example");
  const envPath = path.join(targetPath, ".env");
  if (await fs.pathExists(envExamplePath)) {
    await fs.copy(envExamplePath, envPath);
  }

  // Ensure gitignore exists (template might use 'gitignore' to avoid npm filter)
  const dotGitIgnore = path.join(targetPath, ".gitignore");
  const templateGitIgnore = path.join(targetPath, "gitignore");
  if (await fs.pathExists(templateGitIgnore)) {
    await fs.move(templateGitIgnore, dotGitIgnore);
  }
}

async function processDirectory(directory: string, replacements: Record<string, string>) {
  const files = await fs.readdir(directory);

  for (const file of files) {
    const filePath = path.join(directory, file);
    const stats = await fs.stat(filePath);

    if (stats.isDirectory()) {
      if (file !== "node_modules" && file !== ".git" && file !== ".next") {
        await processDirectory(filePath, replacements);
      }
    } else {
      await replaceInFile(filePath, replacements);
    }
  }
}

async function replaceInFile(filePath: string, replacements: Record<string, string>) {
  // Only process text files
  const extensions = [".ts", ".tsx", ".js", ".jsx", ".json", ".md", ".yml", ".prisma", ".example", "Dockerfile"];
  if (!extensions.includes(path.extname(filePath)) && !filePath.endsWith("Dockerfile") && !filePath.endsWith("docker-compose.yml")) {
    return;
  }

  let content = await fs.readFile(filePath, "utf-8");
  let modified = false;

  for (const [placeholder, value] of Object.entries(replacements)) {
    if (content.includes(placeholder)) {
      content = content.replaceAll(placeholder, value);
      modified = true;
    }
  }

  if (modified) {
    await fs.writeFile(filePath, content, "utf-8");
  }
}
