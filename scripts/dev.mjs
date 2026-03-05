import { existsSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import net from "node:net";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const port = 3001;
const lockPath = resolve(rootDir, ".next/dev/lock");

function isPortOpen(targetPort) {
  return new Promise((resolvePort) => {
    const socket = new net.Socket();

    socket.setTimeout(400);
    socket.once("connect", () => {
      socket.destroy();
      resolvePort(true);
    });
    socket.once("timeout", () => {
      socket.destroy();
      resolvePort(false);
    });
    socket.once("error", () => {
      socket.destroy();
      resolvePort(false);
    });

    socket.connect(targetPort, "127.0.0.1");
  });
}

const portInUse = await isPortOpen(port);

if (portInUse) {
  console.log(`A dev server is already available on http://localhost:${port}`);
  console.log("Reuse that server instead of starting a second Next.js instance.");
  process.exit(0);
}

if (existsSync(lockPath)) {
  rmSync(lockPath, { force: true });
  console.log("Cleared stale Next.js dev lock.");
}

const child = spawn(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["next", "dev", "--webpack", "--port", String(port)],
  {
    cwd: rootDir,
    stdio: "inherit",
    env: process.env,
  },
);

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
