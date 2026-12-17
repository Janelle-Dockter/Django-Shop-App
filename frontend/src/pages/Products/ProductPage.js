import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getProduct } from "../../services/products/products";
import "./ProductPage.css";

export default function ProductPage() {
  const { productId } = useParams();
  const { state } = useLocation();
  const listing = state?.listing;

  const [product, setProduct] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedImage, setSelectedImage] = useState(
    listing?.cover_photo?.image ?? ""
  );
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getProduct(productId)
      .then((data) => {
        if (cancelled) return;

        setProduct(data);

        // Listing.customizations should contain selected customization-option IDs.
        const selectedIds = new Set(
          (listing?.customizations ?? []).map((item) =>
            Number(typeof item === "object" ? item.id : item)
          )
        );

        const initialSelections = {};
        for (const customization of data.customizations ?? []) {
          const match = customization.options.find((option) =>
            selectedIds.has(Number(option.id))
          );
          if (match) initialSelections[customization.id] = match.id;
        }
        setSelectedOptions(initialSelections);

        setSelectedImage(
          listing?.cover_photo?.image ?? data.images?.[0]?.image ?? ""
        );
      })
      .catch((err) => {
        console.error("Product load failed:", err);
        if (!cancelled) setError("Could not load this product.");
      });

    return () => {
      cancelled = true;
    };
  }, [productId, listing]);

  if (error) return <p>{error}</p>;
  if (!product) return <p>Loading product…</p>;

  return (
    <main className="product-page">
      <div className="product-gallery">
        {selectedImage && (
          <img className="product-main-image" src={selectedImage} alt={product.title} />
        )}

        <div className="product-thumbnails">
          {product.images?.map((image) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(image.image)}
              aria-label={`View ${image.title}`}
            >
              <img src={image.image} alt="" />
            </button>
          ))}
        </div>
      </div>

      <section className="product-details">
        <h1>{product.title}</h1>
        <p>${Number(product.price).toFixed(2)}</p>

        {product.customizations?.map((customization) => (
          <fieldset key={customization.id}>
            <legend>{customization.display_name}</legend>
            <select
              value={selectedOptions[customization.id] ?? ""}
              onChange={(event) =>
                setSelectedOptions((previous) => ({
                  ...previous,
                  [customization.id]: event.target.value
                    ? Number(event.target.value)
                    : "",
                }))
              }
            >
              <option value="">Choose {customization.display_name}</option>
              {customization.options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                  {Number(option.price_increase) > 0
                    ? ` (+$${Number(option.price_increase).toFixed(2)})`
                    : ""}
                </option>
              ))}
            </select>
          </fieldset>
        ))}
      </section>

      <details className="product-info">
        <summary>Info about this product</summary>
        <p>{product.description}</p>
      </details>

      <Link to="/listings">Back to products</Link>
    </main>
  );
}
