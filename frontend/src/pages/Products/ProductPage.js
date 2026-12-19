import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getProduct } from "../../services/products/products";
import { getAllSubpages } from "../../services/info/pages";
import CustomDropdown from "../../components/common/CustomDropdown";
import InfoExpansion from "../../components/common/InfoExpansion";
import "./ProductPage.css";

export default function ProductPage() {
  const { productId } = useParams();
  const { state } = useLocation();
  const listing = state?.listing;
  const [freeTextValues, setFreeTextValues] = useState({});
  const [imageFiles, setImageFiles] = useState({});

  const [product, setProduct] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedImage, setSelectedImage] = useState(
    listing?.cover_photo?.image ?? ""
  );
  const [error, setError] = useState("");
  const [expandedImage, setExpandedImage] = useState(null);

  const [price, setPrice] = useState(null);
  const [salePrice, setSalePrice] = useState(null);
  const [saleTagline, setSaleTagline] = useState("");

  const [subpages, setSubpages] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadProductData() {
      try {
        const [productData, subpageData] = await Promise.all([
          getProduct(productId),
          getAllSubpages()
        ]);
        if (!cancelled) {
          setProduct(productData);
          const selectedIds = new Set(
            (listing?.customizations ?? []).map((item) =>
              Number(typeof item === "object" ? item.id : item)
            )
          );

          const initialSelections = {};
          for (const customization of productData.customizations ?? []) {
            const match = customization.options.find((option) =>
              selectedIds.has(Number(option.id))
            );
            if (match) initialSelections[customization.id] = match.id;
          }
          setSelectedOptions(initialSelections);

          setSelectedImage(
            listing?.cover_photo?.image ?? productData.images?.[0]?.image ?? ""
          );
          setSubpages(subpageData);
        }

      }
      catch (error) {
        console.error("Product load failed:", error);
        if (!cancelled) setError("Could not load this product.");
      } 
    }

    loadProductData();

    return () => {
      cancelled = true;
    };
  }, [productId, listing]);

  useEffect(() => {
    if (!product) return;

    const customizationTotal = (product.customizations ?? []).reduce(
      (total, customization) => {
        const selectedId = selectedOptions[customization.id];
        const option = customization.options?.find((item) => String(item.id) === String(selectedId ?? ""));
        return total + (Number(option?.price_increase) || 0);
      },
      0
    );
    
    const regularPrice = (Number(product.price) || 0)  + customizationTotal;
    setPrice(regularPrice);

    const sale = product.sale;
    if (!sale) return;
    const saleAmount = Number(sale?.amount);
    
    if (!sale?.is_active || !Number.isFinite(saleAmount)) {
      setSalePrice(null);
      setSaleTagline("");
      return;
    }
    const formattedAmount = Number.isInteger(saleAmount)
      ? saleAmount
      : saleAmount.toFixed(2);

    let discountedPrice;
    let tagline;

    switch (sale.sale_type) {
      case "PERCENT":
        discountedPrice = regularPrice * (1 - saleAmount / 100);
        tagline = `${formattedAmount}% Off`;
        break;

      case "DOLLAR":
        discountedPrice = regularPrice - saleAmount;
        tagline = `$${formattedAmount} Off`;
        break;

      case "FLAT":
        discountedPrice = saleAmount + customizationTotal;
        tagline = `$${formattedAmount} Base Price`;
        break;

      default:
        setSalePrice(null);
        setSaleTagline("");
        return;
    }

    setSalePrice(Math.max(0, discountedPrice));
    setSaleTagline(tagline);
  }, [product, selectedOptions]);

  
  const showSale = product?.sale !== null;

  const isEntryVisible = (entry) =>
    entry.required_option_id == null ||
    Object.values(selectedOptions).some(
      (optionId) => Number(optionId) === Number(entry.required_option_id)
    );

  if (error) return <p>{error}</p>;
  if (!product) return <p></p>;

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
        {showSale && (
          <span className="sale-tagline">{saleTagline}</span>
        )}
        <div className="product-pricing">
          {showSale ? (
            <>
              <span className="main-price">${salePrice?.toFixed(2)} USD</span>
              <s className="old-price">${price?.toFixed(2)} USD</s>
            </>
          ) : (
            <span className="main-price">${(price ?? Number(product.price)).toFixed(2)} USD</span>
          )}
        </div>
        <h1>{product.title}</h1>

        {product.customizations?.filter(isEntryVisible)?.map((customization) => {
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

        {product.free_text_entries?.filter(isEntryVisible).map((entry) => {
          const maxLength = Number(entry.max_entry_size);

          return (
            <div className="product-entry-row" key={`text-${entry.id}`}>
              <div className="product-entry-control">
                <label htmlFor={`free-text-${entry.id}`}>
                  {entry.display_name}
                  {entry.is_required && <span aria-hidden="true"> *</span>}
                </label>

                <textarea
                  id={`free-text-${entry.id}`}
                  value={freeTextValues[entry.id] ?? ""}
                  onChange={(event) =>
                    setFreeTextValues((previous) => ({
                      ...previous,
                      [entry.id]: event.target.value,
                    }))
                  }
                  required={entry.is_required}
                  maxLength={maxLength > 0 ? maxLength : undefined}
                />
              </div>

              <div className="product-entry-image-slot">
                {entry.image && (
                  <button
                    type="button"
                    className="product-entry-image-button"
                    onClick={() =>
                      setExpandedImage({
                        src: entry.image,
                        alt: `${entry.display_name} example`,
                      })
                    }
                    aria-label={`Enlarge ${entry.display_name} image`}
                  >
                    <img src={entry.image} alt="" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {product.image_entries?.filter(isEntryVisible).map((entry) => {
          const uploadedImage = imageFiles[entry.id]?.preview;
          return (
            <div className="product-entry-row" key={`image-${entry.id}`}>
              <div className="product-entry-control">
                <label htmlFor={`image-entry-${entry.id}`}>
                  {entry.display_name}
                  {entry.is_required && <span aria-hidden="true"> *</span>}
                </label>

                <input
                  id={`image-entry-${entry.id}`}
                  type="file"
                  accept="image/*"
                  required={entry.is_required}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;

                    const reader = new FileReader();
                    reader.onload = () => {
                      setImageFiles((previous) => ({
                        ...previous,
                        [entry.id]: {
                          file,
                          preview: String(reader.result),
                        },
                      }));
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </div>

              <div className="product-entry-image-slot">
                {uploadedImage && (
                  <button
                    type="button"
                    className="product-entry-image-button"
                    onClick={() =>
                      setExpandedImage({
                        src: uploadedImage,
                        alt: `${entry.display_name} preview`,
                      })
                    }
                    aria-label={`Preview uploaded image for ${entry.display_name}`}
                  >
                    <img src={uploadedImage} alt="" />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </section>

      <div className="product-info">
        <InfoExpansion
          title="Product Info"
          content={product.description ?? ""}
        />
        {subpages.filter((p) => p.is_product_info).map((subpage) => {
          return (<InfoExpansion 
            title={subpage.title}
            content={subpage.contents}
          />);
        })}
      </div>
      
      <div className="product-help">
        <p>
          ✦ View Related Products:{" "}
          {product.categories.map((category) => {
            return (<Link to={`/listings?category=${encodeURIComponent(category.id)}`}> {category.name} | </Link>);
          })}
          {product.subcategories.map((subcategory) => {
            return (<Link to={`/listings?subcategory=${encodeURIComponent(subcategory.id)}`}> {subcategory.name} | </Link>);
          })}
          <Link to={`/listings`}> All Products </Link> ✦
        </p>
        <p>
          ✦ Not seeing what you're looking for?{" "}
          <Link to="/contact/custom">Request a custom design</Link>. ✦
        </p>
        <p>
          ✦ Still have questions? Check out our{" "}
          <Link to="/info">FAQ</Link> or{" "}
          <Link to="/contact">reach out</Link> to us directly. ✦
        </p>
      </div>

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
