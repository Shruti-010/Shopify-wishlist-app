// CHECK WISHLIST STATE ON PAGE LOAD

document.addEventListener("DOMContentLoaded", async () => {
  const buttons = document.querySelectorAll(".wishlist-btn");

  for (const btn of buttons) {
    const productId = btn.dataset.productId;
    const customerId = btn.dataset.customerId;
    const shop = btn.dataset.shop;

    if (!customerId) continue;

    try {
      const params = new URLSearchParams({
        productId,
        customerId,
        shop,
      });

      const response = await fetch(
        `https://caribbean-oldest-mills-colors.trycloudflare.com/api/wishlist?${params}`
      );

      const result = await response.json();

      if (result.inWishlist) {
        btn.classList.add("active");
      }

    } catch (error) {
      console.error("Wishlist state check error:", error);
    }
  }
});

// CLICK HANDLER
document.addEventListener("click", async function (e) {
  const btn = e.target.closest(".wishlist-btn");
  if (!btn) return;

  const productId = btn.dataset.productId;
  const customerId = btn.dataset.customerId;
  const shop = btn.dataset.shop;

  // Check login
  if (!customerId) {
    alert("Please login to add to wishlist");
    return;
  }

  const isActive = btn.classList.contains("active");

  try {
    const formData = new FormData();
    formData.append("productId", productId);
    formData.append("customerId", customerId);
    formData.append("shop", shop);

    const response = await fetch(
      "https://caribbean-oldest-mills-colors.trycloudflare.com/api/wishlist",
      {
        method: isActive ? "DELETE" : "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (response.ok) {
      btn.classList.toggle("active");
    }

  } catch (error) {
    console.error("Wishlist error:", error);
  }
});