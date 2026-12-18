import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getProduct } from "../../services/products/products";
import CustomDropdown from "../../components/common/CustomDropdown";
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
  const [expandedImage, setExpandedImage] = useState(null);

  useEffect(() => {
    let cancelled = false;

    getProduct(productId)
      .then((data) => {
        if (cancelled) return;

        setProduct(data);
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
            <button className="thumbnail-image-button"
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

        {product.customizations?.map((customization) => {
          const selectedOption = customization.options.find((option) => String(option.id) === String(selectedOptions[customization.id] ?? ""));
          const optionImage = selectedOption?.image;
          const customizationImage = customization.image;

          const imageSrc =
            (typeof optionImage === "string" ? optionImage : optionImage?.image) ||
            (typeof customizationImage === "string" ? customizationImage : customizationImage?.image);

          return(
            <fieldset key={customization.id}>
              <div className="customization-row">
                <div className="customization-dropdown">
                  <CustomDropdown
                    label={customization.display_name}
                    value={selectedOptions[customization.id] ?? ""}
          
                    onChange={(nextSelect) => 
                      setSelectedOptions((previous) => ({
                        ...previous,
                        [customization.id]: nextSelect ? Number(nextSelect) : "",
                      }))
                    }
                    options={[
                      { value: "", label: customization.default_text ? `${customization.default_text}` : `Choose ${customization.display_name}` },
                      ...customization.options.map((option) => ({
                        value: option.id,
                        label: `${option.name}${
                          Number(option.price_increase) > 0 ? ` (+$${Number(option.price_increase).toFixed(2)})` : ""
                        }`
                      })),
                    ]}
                  />
                </div>
                <div className="customization-image-slot">
                  {imageSrc && (
                    <button
                      type="button"
                      className="customization-image-button"
                      onClick={() =>
                        setExpandedImage({
                          src: imageSrc,
                          alt: selectedOption
                            ? `${selectedOption.name} option`
                            : `${customization.display_name} customization`,
                        })
                      }
                      aria-label="Enlarge customization image"
                    >
                      <img
                        src={imageSrc}
                        alt={
                          selectedOption
                            ? `${selectedOption.name} option`
                            : `${customization.display_name} customization`
                        }
                      />
                    </button>
                  )}
                </div>
              </div>
            </fieldset>
          )
        })}
      </section>

      <details className="product-info">
        <summary>Info about this product</summary>
        <p>{product.description}</p>
      </details>

      <Link to="/listings">Back to products</Link>

      {expandedImage && (
        <div
          className="image-modal-backdrop"
          role="presentation"
          onClick={() => setExpandedImage(null)}
        >
          <div
            className="image-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged customization image"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="image-modal-close"
              onClick={() => setExpandedImage(null)}
              aria-label="Close enlarged image"
            >
              &times;
            </button>

            <img src={expandedImage.src} alt={expandedImage.alt} />
          </div>
        </div>
      )}
    </main>
  );
}
