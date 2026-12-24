const { execSync } = require("child_process");
const localBranch = execSync("git rev-parse --abbrev-ref HEAD")
  .toString()
  .trim();
const validBranchRegex =
  /^(feature|bugfix|improvement|library|prerelease|release|hotfix)\/[a-z0-9._-]+$/;

const isValidBranch = validBranchRegex.test(localBranch);

if (!isValidBranch) {
  const message = [
    "There is something wrong with your branch name.",
    "Branch names in this project must adhere to this contract:",
    `${validBranchRegex}`,
    "Your commit will be rejected. Rename your branch to a valid name and try again.",
  ].join("\n");

  // eslint-disable-next-line no-console
  console.error(message);
  process.exit(1);
}

process.exit(0);
