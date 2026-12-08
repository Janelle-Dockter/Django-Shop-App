document.addEventListener("DOMContentLoaded", () => {
  const product = document.getElementById("id_product");
  const cover = document.getElementById("id_cover_photo");
  const hover = document.getElementById("id_hover_photo");

  function getPreview(select) {
      let preview = select.parentElement.querySelector(".image-preview");

      if (!preview) {
        preview = document.createElement("img");
        preview.className = "image-preview";
        preview.alt = "Selected image preview";
        preview.style.cssText =
          "display:block; max-width:160px; max-height:120px; margin-top:6px;";
        select.insertAdjacentElement("afterend", preview);
      }

      return preview;
  }

  function updatePreview(select) {
    const preview = getPreview(select);
    const url = select.selectedOptions[0]?.dataset.imageUrl;

    preview.src = url || "";
    preview.style.display = url ? "block" : "none";
  }

  async function loadImages(productId, preserveSelections) {
      const previousCover = preserveSelections ? cover.value : "";
      const previousHover = preserveSelections ? hover.value : "";

      cover.replaceChildren(new Option("- Select an option -", ""));
      hover.replaceChildren(new Option("- Select an option -", ""));

      if (!productId) {
        updatePreview(cover);
        updatePreview(hover);
        return;
      }

      const url =
        `/admin/products/listing/image-options/` +
        `?product_id=${encodeURIComponent(productId)}`;

      const response = await fetch(url);
      if (!response.ok) return;

      const images = await response.json();

      for (const image of images) {
        for (const select of [cover, hover]) {
          const option = new Option(image.text, image.id);
          option.dataset.imageUrl = image.url;
          select.add(option);
        }
      }

      cover.value = previousCover;
      hover.value = previousHover;

      updatePreview(cover);
      updatePreview(hover);
  }

  if (!product || !cover || !hover) return;

  loadImages(product.value, true);
  product.addEventListener("change", () => loadImages(product.value, false));
  cover.addEventListener("change", () => updatePreview(cover));
  hover.addEventListener("change", () => updatePreview(hover));
});  
