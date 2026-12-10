import fs from "fs";
import path from "path";
import { DISH_IMAGES, type FeaturedDishImageId } from "@/content/images";

export function getAvailableDishImages(): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const id of Object.keys(DISH_IMAGES) as FeaturedDishImageId[]) {
    const src = DISH_IMAGES[id].src.replace(/^\//, "");
    const fullPath = path.join(process.cwd(), "public", src);
    result[id] = fs.existsSync(fullPath);
  }
  return result;
}
