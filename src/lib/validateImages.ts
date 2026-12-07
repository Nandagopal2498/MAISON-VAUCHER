import fs from "fs";
import path from "path";
import crypto from "crypto";

/**
 * Dev-time validation: compares SHA-256 file hashes of all existing images
 * in public/images/watches/ and throws if any two files are identical.
 */
export function validateUniqueWatchImages(): void {
  if (typeof window !== "undefined") return;
  const dir = path.join(process.cwd(), "public", "images", "watches");
  if (!fs.existsSync(dir)) return;

  const files = fs.readdirSync(dir).filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f));
  const seenHashes = new Map<string, string>();

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const buffer = fs.readFileSync(fullPath);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");
    const existing = seenHashes.get(hash);
    if (existing) {
      throw new Error(
        `Duplicate watch image content detected: "${file}" is identical to "${existing}" (SHA-256: ${hash})`
      );
    }
    seenHashes.set(hash, file);
  }
}
