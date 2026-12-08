function addImageOptions(select, images) {
  for (const image of images) {
    const option = new Option(image.text, image.id);
    option.dataset.imageUrl = image.url;
    select.add(option);
  }
}

function updatePreview(select) {
  let preview = select.parentElement.querySelector(".image-preview");

  if (!preview) {
    preview = document.createElement("img");
    preview.className = "image-preview";
    preview.style.cssText = "display:block; max-width:160px; max-height:120px; margin-top:6px;";
    select.insertAdjacentElement("afterend", preview);
  }

  const url = select.selectedOptions[0]?.dataset.imageUrl;
  preview.src = url || "";
  preview.style.display = url ? "block" : "none";
}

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
    addImageOptions(cover, images);
    addImageOptions(hover, images);
  });

  cover.addEventListener("change", () => updatePreview(cover));
  hover.addEventListener("change", () => updatePreview(hover));
});