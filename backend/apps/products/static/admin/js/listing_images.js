document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const cover = document.getElementById("id_cover_photo");
  const hover = document.getElementById("id_hover_photo");

  if (!product || !cover || !hover) return;

  product.addEventListener("change", async () => {
    // Clear stale selections when the product changes.
    cover.replaceChildren(new Option("---------", ""));
    hover.replaceChildren(new Option("---------", ""));

    if (!product.value) return;

    const url =
      `/admin/products/listing/image-options/` +
      `?product_id=${encodeURIComponent(product.value)}`;

    const response = await fetch(url);
    if (!response.ok) return;

    const images = await response.json();

    for (const image of images) {
      cover.add(new Option(image.text, image.id));
      hover.add(new Option(image.text, image.id));
    }
  });
});