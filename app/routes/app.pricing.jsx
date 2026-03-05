// import { useNavigate } from "react-router";
import { authenticate } from "../shopify.server";

export async function loader({ request}){
  const {billing} = await authenticate.admin(request);

  await billing.require({
    plans: ["Pro"],
    isTest: true,
    onFailure: async () => billing.request({
      plan: "Pro",
    }),
  });
   return new Response(JSON.stringify({ ok: true}), {
    headers: { "Content-Type" : "application/json"},
   });
}

export default function PricingPage() {

// const handleUpgrade = () => {
//   window.location.href = "/app/billing";
// };

  return (
    <s-page heading="Pricing">

      {/* Upgrade Banner */}
      <s-section padding="base">
        <s-card padding="base">
          <s-heading level="2">Upgrade to Pro</s-heading>
          <s-paragraph>
            You are currently on the free plan. Upgrade to unlock more features.
          </s-paragraph>
          <div style={{ marginTop: "12px" }}>
            <s-button
              variant="primary"
              onClick={handleUpgrade}
            >
              Upgrade to Pro
            </s-button>
          </div>
        </s-card>
      </s-section>

      {/* Pricing Cards */}
      <s-section padding="base">

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
        >

          {/* FREE PLAN */}
          <s-card padding="base">
            <s-heading level="2">Free</s-heading>
            <s-paragraph>Free plan with basic features</s-paragraph>

            <div style={{ marginTop: "16px" }}>
              <s-paragraph>✔ 100 wishlist per day</s-paragraph>
              <s-paragraph>✔ 500 Products</s-paragraph>
              <s-paragraph>✔ Basic customization</s-paragraph>
              <s-paragraph>✔ Basic support</s-paragraph>
            </div>

            <s-box padding-block-start="300">
              <s-button
                variant="primary"
                onClick={handleUpgrade}
              >
                Upgrade to Pro
              </s-button>
            </s-box>
          </s-card>

          {/* PRO PLAN */}
          <s-card padding="base">
            <s-heading level="2">Pro</s-heading>
            <s-heading level="3">$10 / month</s-heading>

            <div style={{ marginTop: "16px" }}>
              <s-paragraph>✔ Unlimited wishlist per day</s-paragraph>
              <s-paragraph>✔ 10,000 Products</s-paragraph>
              <s-paragraph>✔ Advanced customization</s-paragraph>
              <s-paragraph>✔ Priority support</s-paragraph>
            </div>

            <div style={{ marginTop: "20px" }}>
              <s-button
                variant="primary"
                onClick={handleUpgrade}
              >
                Upgrade to Pro
              </s-button>
            </div>
          </s-card>

        </div>

      </s-section>

    </s-page>
  );
}

