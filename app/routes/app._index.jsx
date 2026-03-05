import { useEffect } from "react";
import { useFetcher, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import db from "../db.server";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const wishlist = await db.wishlist.findMany({
    orderBy: { createdAt: "desc" },
  });

  const wishlistWithProducts = [];

  for (const item of wishlist) {
    const response = await admin.graphql(
      `#graphql
      query getProduct($id: ID!) {
        product(id: $id) {
          id
          title
          featuredImage {
            url
          }
        }
      }`,
      {
        variables: {
          id: `gid://shopify/Product/${item.productId}`,
        },
      }
    );

    const data = await response.json();

    wishlistWithProducts.push({
      ...item,
      product: data.data.product,
    });
  }

  return { wishlist: wishlistWithProducts };
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const color = ["Red", "Orange", "Yellow", "Green"][
    Math.floor(Math.random() * 4)
  ];
  const response = await admin.graphql(
    `#graphql
      mutation populateProduct($product: ProductCreateInput!) {
        productCreate(product: $product) {
          product {
            id
            title
            handle
            status
            variants(first: 10) {
              edges {
                node {
                  id
                  price
                  barcode
                  createdAt
                }
              }
            }
          }
        }
      }`,
    {
      variables: {
        product: {
          title: `${color} Snowboard`,
        },
      },
    },
  );
  const responseJson = await response.json();
  const product = responseJson.data.productCreate.product;
  const variantId = product.variants.edges[0].node.id;
  const variantResponse = await admin.graphql(
    `#graphql
    mutation shopifyReactRouterTemplateUpdateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        productVariants {
          id
          price
          barcode
          createdAt
        }
      }
    }`,
    {
      variables: {
        productId: product.id,
        variants: [{ id: variantId, price: "100.00" }],
      },
    },
  );
  const variantResponseJson = await variantResponse.json();

  return {
    product: responseJson.data.productCreate.product,
    variant: variantResponseJson.data.productVariantsBulkUpdate.productVariants,
  };
};

export default function Index() {
  const { wishlist } = useLoaderData();

  return (

    <s-page heading="Product Details" inlineSize="base">
      <s-section>
        <s-card padding-block-end="400">
          <s-heading size="heading-lg">
            Wishlist Products
          </s-heading>
          <s-table>
            <s-table-header-row>
              <s-table-header>Customer ID</s-table-header>
              <s-table-header>Product Name</s-table-header>
              <s-table-header>Product Image</s-table-header>
              <s-table-header>Created At</s-table-header>
            </s-table-header-row>

            <s-table-body>

              {wishlist.map((item) => (
                <s-table-row key={item.id}>

                  <s-table-cell>{item.customerId}</s-table-cell>
                  <s-table-cell>{item.product?.title}</s-table-cell>
                  <s-table-cell> <img src={item.product?.featuredImage?.url} width="40" /></s-table-cell>
                  <s-table-cell>{new Date(item.createdAt).toLocaleDateString()} </s-table-cell>
                </s-table-row>
              ))}

            </s-table-body>

          </s-table>

        </s-card>
      </s-section>

    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
