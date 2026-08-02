import "server-only";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { ImageCategory, SiteImage } from "@/types/image";

const imageRoot = join(process.cwd(), "public", "images");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const categoryAltText: Record<ImageCategory, string> = {
  hero: "Hacıoğulları Mebel Fabriki tərəfindən hazırlanmış premium interyer layihəsi",
  "living-room": "Fərdi ölçüdə hazırlanmış premium qonaq otağı mebeli",
  bedroom: "Zərif dizaynlı yataq otağı mebeli və interyer həlli",
  kitchen: "Müasir materiallarla hazırlanmış fərdi mətbəx mebeli",
  dining: "Premium yemək otağı üçün masa və oturacaq həlli",
  chair: "Keyfiyyətli materiallardan hazırlanmış müasir stul modeli",
  sofa: "Rahat və zərif dizaynlı premium divan modeli",
  logo: "Hacıoğulları Mebel Fabriki qızılı monoqram loqosu",
};

const galleryImageCategories: ImageCategory[] = ["hero", "living-room", "bedroom", "kitchen", "dining", "chair", "sofa"];

function getFileExtension(filename: string) {
  const extensionStart = filename.lastIndexOf(".");
  return extensionStart === -1 ? "" : filename.slice(extensionStart).toLowerCase();
}

export function getImagesByCategory(category: ImageCategory): SiteImage[] {
  const categoryPath = join(imageRoot, category);

  return readdirSync(categoryPath)
    .filter((filename) => supportedExtensions.has(getFileExtension(filename)))
    .sort((first, second) => first.localeCompare(second))
    .map((filename, index) => ({
      id: `${category}-${index + 1}`,
      src: `/images/${category}/${filename}`,
      alt: categoryAltText[category],
      category,
      filename,
    }));
}

export function getAllSiteImages() {
  return galleryImageCategories.flatMap((category) => getImagesByCategory(category));
}

export function getFirstImageByCategory(category: ImageCategory) {
  const [image] = getImagesByCategory(category);

  if (!image) {
    throw new Error(`No image found in public/images/${category}.`);
  }

  return image;
}

export function getImageByCategoryAt(category: ImageCategory, index: number) {
  const images = getImagesByCategory(category);
  const image = images[index] ?? images[0];

  if (!image) {
    throw new Error(`No image found in public/images/${category}.`);
  }

  return image;
}

export function getPrimaryHeroImage() {
  const mainHeroImage = getImagesByCategory("hero").find((image) => image.filename.startsWith("main1."));

  if (!mainHeroImage) {
    throw new Error("No main1 hero image found in public/images/hero.");
  }

  return mainHeroImage;
}

export function getLogoImage() {
  return getFirstImageByCategory("logo");
}