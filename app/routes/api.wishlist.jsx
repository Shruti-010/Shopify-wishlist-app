import db from "../db.server";
import { corsResponse } from "../utils/cors.server";

export async function loader() {
  return corsResponse({
    ok: true,
    message: "hello from API",
  });
}

export async function action({ request }) {
  const method = request.method;

  // Handle preflight
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "*",
      },
    });
  }

  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const { id, customerId, productId, shop } = data;

  switch (method) {
    case "POST": {
      if (!customerId || !productId || !shop) {
        return corsResponse({
          message: "Missing data. Required: customerId, productId, shop"
        },
          { status: 400 }
        );
      }

      const wishlist = await db.wishlist.create({
        data: {
          customerId,
          productId,
          shop,
        },
      });

      return corsResponse({
        message: "Product added to wishlist",
        wishlist,
      },
        { status: 201 }
      );
    }

    case "PATCH": {
      if (!id) {
        return corsResponse({ message: "Missing id" },
          { status: 400, }
        );
      }

      const updated = await db.wishlist.update({
        where: { id: Number(id) },
        data: {
          productId,
        },
      });

      return corsResponse(updated);
    }

    case "DELETE": {
      if (!customerId || !productId || !shop) {
        return corsResponse({
          message:
            "Missing data. Required: customerId, productId, shop",
        },
          { status: 400 }
        );
      }

      await db.wishlist.deleteMany({
        where: {
          customerId,
          productId,
          shop, // Important for multi-store safety
        },
      });

      return corsResponse({ message: "Deleted successfully" });
    }

    default:
      return corsResponse(
        { message: "Method Not Allowed" },
        { status: 405 }
      );
  }
}