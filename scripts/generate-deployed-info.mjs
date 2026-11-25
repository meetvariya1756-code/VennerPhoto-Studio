import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const GIT_DIR_FALLBACK = '/var/www/vhosts/vennerphoto.com/git/VennerPhoto-Studio';

function getGitOutput(command) {
  try {
    return execSync(command, { cwd: rootDir, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch (err) {
    try {
      // Fallback with explicit git-dir if inside Plesk environment
      const fallbackCmd = command.replace(/^git\s/, `git --git-dir="${GIT_DIR_FALLBACK}" --work-tree="${rootDir}" `);
      return execSync(fallbackCmd, { cwd: rootDir, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
    } catch {
      return null;
    }
  }
}

function generateDeploymentInfo() {
  const commit = getGitOutput('git rev-parse --short HEAD') || 'unknown';
  const fullCommit = getGitOutput('git rev-parse HEAD') || 'unknown';
  const branch = getGitOutput('git rev-parse --abbrev-ref HEAD') || 'main';
  const message = getGitOutput('git log -1 --pretty=%s') || 'No commit message';
  const author = getGitOutput('git log -1 --pretty="%an <%ae>"') || 'System';
  const commitDate = getGitOutput('git log -1 --pretty=%cI') || new Date().toISOString();
  const deployedAt = new Date().toISOString();

  const deployData = {
    commit,
    fullCommit,
    branch,
    message,
    author,
    commitDate,
    deployedAt,
    environment: process.env.NODE_ENV || 'production',
  };

  const publicPath = path.join(rootDir, 'public', 'deployed.json');
  const libPath = path.join(rootDir, 'src', 'lib', 'deployed.json');

  fs.writeFileSync(publicPath, JSON.stringify(deployData, null, 2), 'utf8');
  console.log(`✅ Generated public deployment file: ${publicPath}`);

  fs.writeFileSync(libPath, JSON.stringify(deployData, null, 2), 'utf8');
  console.log(`✅ Generated lib deployment file: ${libPath}`);

  return deployData;
}

generateDeploymentInfo();

