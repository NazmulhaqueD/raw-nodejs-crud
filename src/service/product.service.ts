import fs from "fs";
import path from "path";
import type { Product } from "../types/product.type";

const filePath = path.join(process.cwd(), "./src/database/db.json");
// read product here
export const readProduct = () => {
  const products = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(products);
};

export const productInsert = (payload: Product[]) => {
  fs.writeFileSync(filePath, JSON.stringify(payload));
};
