import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { billing } = await authenticate.admin(request);

  const { hasActivePayment } = await billing.check({
    plans: ["Pro"],
  });

  if (!hasActivePayment) {
    return billing.request({
      plan: "Pro",
      isTest: true,
    });
  }

  return null;
};
