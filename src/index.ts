#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import path from "path";
import fs from "fs-extra";
import { promptProjectMetadata } from "./prompts/index.js";
import { generateProject } from "./generators/project.js";
import { runAutomation } from "./utils/automation.js";

const program = new Command();

program
  .name("create-stackpilot")
  .description("Generate a complete production-ready AI SaaS starter application")
  .version("1.0.0");

program
  .argument("[project-name]", "Name of the project")
  .action(async (projectName) => {
    console.log(chalk.cyan("\n🚀 Welcome to StackPilot!"));
    
    try {
      const metadata = await promptProjectMetadata(projectName);
      const targetPath = path.resolve(process.cwd(), metadata.projectName);

      if (fs.existsSync(targetPath)) {
        console.error(chalk.red(`\nError: Directory ${metadata.projectName} already exists.`));
        process.exit(1);
      }

      console.log(chalk.gray(`\nGenerating project in: ${targetPath}...\n`));
      
      await generateProject(targetPath, metadata);
      await runAutomation(targetPath);

      console.log(chalk.cyan("\n✨ Project ready!"));
      console.log(chalk.white(`\nNext steps:`));
      console.log(chalk.white(`  cd ${metadata.projectName}`));
      console.log(chalk.white("  npm run dev\n"));
      console.log(chalk.gray("Happy building! 🚀\n"));
      
    } catch (error) {
      if (error instanceof Error && error.message.includes("force closed")) {
        console.log(chalk.yellow("\nSetup cancelled. See you next time!"));
      } else {
        console.error(chalk.red("\nAn error occurred:"), error);
      }
      process.exit(1);
    }
  });

program.parse();


