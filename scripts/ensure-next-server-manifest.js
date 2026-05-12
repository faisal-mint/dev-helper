/**
 * Next dev expects `.next/server/middleware-manifest.json` to exist once the compiler
 * has emitted it. If `.next` is half-deleted, antivirus-locked, or a build was interrupted,
 * `next dev` crashes with ENOENT. This writes the same empty shape webpack would emit
 * when there is no middleware, so the dev server can boot and then replace the file.
 */
const fs = require("fs");
const path = require("path");

const serverDir = path.join(process.cwd(), ".next", "server");
const manifestPath = path.join(serverDir, "middleware-manifest.json");

const emptyManifest = {
  version: 3,
  middleware: {},
  functions: {},
  sortedMiddleware: [],
};

function manifestNeedsStub() {
  if (!fs.existsSync(manifestPath)) return true;
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    return (
      typeof parsed.version !== "number" ||
      typeof parsed.middleware !== "object" ||
      typeof parsed.functions !== "object" ||
      !Array.isArray(parsed.sortedMiddleware)
    );
  } catch {
    return true;
  }
}

if (manifestNeedsStub()) {
  fs.mkdirSync(serverDir, { recursive: true });
  fs.writeFileSync(manifestPath, `${JSON.stringify(emptyManifest, null, 2)}\n`, "utf8");
  process.stderr.write(
    "[dev_helper] Restored stub middleware-manifest.json under .next/server (safe when no Edge middleware).\n",
  );
}
