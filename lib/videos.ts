import "server-only";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const videoRoot = join(process.cwd(), "public", "videos", "main");
const supportedExtensions = new Set([".mp4", ".webm", ".mov"]);

function getFileExtension(filename: string) {
  const extensionStart = filename.lastIndexOf(".");
  return extensionStart === -1 ? "" : filename.slice(extensionStart).toLowerCase();
}

export function getProductionVideos() {
  const videoFiles = readdirSync(videoRoot)
    .filter((filename) => supportedExtensions.has(getFileExtension(filename)))
    .sort((first, second) => first.localeCompare(second));

  if (videoFiles.length === 0) {
    throw new Error("No production videos found in public/videos/main.");
  }

  return videoFiles.map((filename, index) => ({
    id: `production-video-${index + 1}`,
    src: `/videos/main/${filename}`,
    title: `İstehsal prosesi ${index + 1}`,
  }));
}