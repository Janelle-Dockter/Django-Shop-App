document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const customizations = document.getElementById("id_customizations");

  if (!product || !customizations) return;

  product.addEventListener("change", async () => {
    customizations.replaceChildren();

    if (!product.value) return;

    const url =
      `/admin/products/listing/customization-options/` +
      `?product_id=${encodeURIComponent(product.value)}`;

    const response = await fetch(url);
    if (!response.ok) return;

    const options = await response.json();

    for (const option of options) {
      customizations.add(new Option(option.text, option.id));
    }
  });
});