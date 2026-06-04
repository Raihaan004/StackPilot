import { input, password } from "@inquirer/prompts";

export interface ProjectMetadata {
  projectName: string;
  openaiKey: string;
  clerkPublishableKey: string;
  clerkSecretKey: string;
}

export async function promptProjectMetadata(initialName?: string): Promise<ProjectMetadata> {
  const projectName = await input({
    message: "Project name:",
    default: initialName || "my-stackpilot-app",
    validate: (val) => val.length > 0 || "Project name is required",
  });

  const openaiKey = await password({
    message: "OpenAI API Key:",
    validate: (val) => val.startsWith("sk-") || "Invalid OpenAI Key format",
  });

  const clerkPublishableKey = await input({
    message: "Clerk Publishable Key:",
    validate: (val) => val.startsWith("pk_") || "Invalid Clerk Publishable Key",
  });

  const clerkSecretKey = await password({
    message: "Clerk Secret Key:",
    validate: (val) => val.startsWith("sk_") || "Invalid Clerk Secret Key",
  });

  return {
    projectName,
    openaiKey,
    clerkPublishableKey,
    clerkSecretKey,
  };
}
