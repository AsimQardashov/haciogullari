export type ImageCategory = "hero" | "living-room" | "bedroom" | "kitchen" | "dining" | "chair" | "sofa" | "logo";

export type ProductImageCategory = Exclude<ImageCategory, "hero" | "logo">;

export type SiteImage = Readonly<{
  id: string;
  src: string;
  alt: string;
  category: ImageCategory;
  filename: string;
}>;