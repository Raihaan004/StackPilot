import { execa } from "execa";
import ora from "ora";
import chalk from "chalk";

export async function runAutomation(targetPath: string) {
  const spinner = ora();

  try {
    // 1. Initialize Git
    spinner.start("Initializing Git repository...");
    await execa("git", ["init"], { cwd: targetPath });
    spinner.succeed(chalk.green("Git repository initialized."));

    // 2. Install Dependencies
    spinner.start("Installing dependencies (this may take a minute)...");
    await execa("npm", ["install", "--legacy-peer-deps"], { cwd: targetPath, shell: true });
    spinner.succeed(chalk.green("Dependencies installed."));

    // 3. Initial Commit
    spinner.start("Creating initial commit...");
    await execa("git", ["add", "."], { cwd: targetPath });
    await execa("git", ["commit", "-m", "Initial commit from StackPilot"], { cwd: targetPath });
    spinner.succeed(chalk.green("Initial commit created."));

  } catch (error) {
    spinner.fail(chalk.red("Post-scaffold automation failed."));
    console.error(error);
    console.log(chalk.yellow("\nYou might need to run 'npm install' and 'git init' manually."));
  }
}
