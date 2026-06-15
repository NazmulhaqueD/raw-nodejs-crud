import type { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/product.controller";
import { sendResponse } from "../utility/sendResponse";

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method?.toLocaleLowerCase();
  //   console.log(url,method);

  //   root route
  if (url === "/" && method === "get") {
    sendResponse(res, 200, true, "Hello i am root server");
  } else if (url?.startsWith("/products")) {
    productController(req, res);
  }
  //   notfound route handle here
  else {
    sendResponse(res, 404, false, "This route is notfound");
  }
};
