import type { IncomingMessage, ServerResponse } from "http";
import { productInsert, readProduct } from "../service/product.service";
import type { Product } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method?.toLocaleLowerCase();
  const partsUrl = url?.split("/");
  const id =
    partsUrl && partsUrl[1] === "products" ? Number(partsUrl[2]) : null;

  // ====all product get here====
  if (url === "/products" && method === "get") {
    try {
      const products = readProduct();
      sendResponse(res, 200, true, "Product get successfully", products);
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong!!");
    }
  }
  // ===single-product-get-here====
  else if (method === "get" && id !== null) {
    try {
      const products = readProduct();
      const product = products.find((p: Product) => p.id === id);

      if (!product) {
        return sendResponse(res, 404, false, "This product is not found");
      }

      sendResponse(res, 200, true, "product founded successfully", product);
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!!");
    }
  }

  //   ====product-create-by-post-method=====
  else if (method === "post" && url === "/products") {
    try {
      const products = readProduct();
      const body = await parseBody(req);

      const newProduct = {
        id: Date.now(),
        ...body,
      };

      products.push(newProduct);
      productInsert(products);
      sendResponse(res, 200, true, "Product created successfully", newProduct);
    } catch (error) {
      return sendResponse(
        res,
        500,
        false,
        "Something went wrong for post product",
      );
    }
  }
  //   ====product-update-by-put-method=====
  else if (method === "put" && id !== null) {
    try {
      const products = readProduct();
      const body = await parseBody(req);
      const index = products.findIndex((p: Product) => p.id === id);
      console.log(index);

      if (index < 0) {
        return sendResponse(res, 404, false, "This product is notfound!!");
      }
      products[index] = { id: id, ...body };
      productInsert(products);
      sendResponse(
        res,
        200,
        true,
        "Product updated successfully",
        products[index],
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!!");
    }
  }
  //   ====delete-method-operation====
  else if (method === "delete" && id !== null) {
    try {
      const products = readProduct();
      const index = products.findIndex((p: Product) => p.id === id);

      if (index < 0) {
        return sendResponse(res, 404, false, "This product is notfound!!");
      }

      products.splice(index, 1);
      productInsert(products);

      sendResponse(res, 200, true, "Product delete successfully");
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!!");
    }
  }
};
