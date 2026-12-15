document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const categories = document.getElementById("id_categories");

  if (!product || !categories) return;

  product.addEventListener("change", async () => {
    categories.replaceChildren();

    if (!product.value) return;

    const url =
      `/admin/products/listing/categories/` +
      `?product_id=${encodeURIComponent(product.value)}`;

    const response = await fetch(url);
    if (!response.ok) return;

    const options = await response.json();

    for (const option of options) {
      categories.add(new Option(option.text, option.id));
    }
  });
});