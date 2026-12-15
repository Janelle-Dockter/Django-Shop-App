document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const display = document.querySelector(".field-product_title .readonly");

  if (!product || !display) return;

  product.addEventListener("change", async () => {
    display.textContent = "";

    if (!product.value) return;

    const url =
      `/admin/products/listing/product-title/` +
      `?product_id=${encodeURIComponent(product.value)}`;

    try {
      const response = await fetch(url);
      if (!response.ok) return;

      const data = await response.json();
      display.textContent = data.title;
    } catch (error) {
      console.error("Could not load product title:", error);
    }
  });
});