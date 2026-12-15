document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const subcategories = document.getElementById("id_subcategories");

  if (!product || !categories) return;

  product.addEventListener("change", async () => {
    subcategories.replaceChildren();

    if (!product.value) return;

    const url =
      `/admin/products/listing/subcategories/` +
      `?product_id=${encodeURIComponent(product.value)}`;

    const response = await fetch(url);
    if (!response.ok) return;

    const options = await response.json();

    for (const option of options) {
      subcategories.add(new Option(option.text, option.id));
    }
  });
});