import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getCategories } from "../../../../services/products/categories";
import CustomDropdown from "../../../../components/common/CustomDropdown";
import "./Listings.css";

const PAGE_SIZE = 20;

export default function Listings({ fetchListings, onLoadingChange }) {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "";
  const subcategoryParam = searchParams.get("subcategory") ?? "";

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;

    async function loadListings() {
      onLoadingChange?.(false);
      try {
        const [listingData, categoryData] = await Promise.all([fetchListings(), getCategories()]);
        if (!cancelled) {
          setListings(listingData);
          setCategories(categoryData.categories);
          setSubcategories(categoryData.subcategories);
          setCategoryId(categoryParam);
          setSubcategoryId(subcategoryParam);
        }
      }
      catch {
        if (!cancelled)
          setError("Could not load listings and categories.")
      }
      finally {
        if (!cancelled)
          onLoadingChange?.(true)
      }
    }

    loadListings();

    return () => {
      cancelled = true;
    };
  }, [fetchListings, onLoadingChange, categoryParam, subcategoryParam,]);

  const filteredAndSortedListings  = useMemo(() => {
    const filtered = listings.filter((item) => {
      const matchesCategory =
        !categoryId || item.categories?.includes(Number(categoryId));
      const matchesSubcategory =
        !subcategoryId || item.subcategories?.includes(Number(subcategoryId));

      return matchesCategory && matchesSubcategory;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "newest") return Date.parse(b.created_at) - Date.parse(a.created_at);
      if (sortBy === "oldest") return Date.parse(a.created_at) - Date.parse(b.created_at);
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
    });
  }, [listings, categoryId, subcategoryId, sortBy]);

  const visibleListings = filteredAndSortedListings.slice(0, visibleCount);

  const visibleSubcategories = useMemo(() => {
    if (!categoryId) return subcategories;

    return subcategories.filter(
      (subcategory) => Number(subcategory.parent) === Number(categoryId)
    );
  }, [subcategories, categoryId]);

  if (error) return <p style={{ marginLeft: "1rem" }}>{error}</p>;

  return (
    <main className="products-page">
      <aside className="filters">
        <h2 className="filter-title">Filters</h2>

        <CustomDropdown
          label="Category"
          value={categoryId}

          onChange={(nextCategory) => {
            setVisibleCount(PAGE_SIZE);
            setCategoryId(nextCategory);
            setSubcategoryId("");

            const nextParams = new URLSearchParams(searchParams);
            nextParams.delete("subcategory");
            if (nextCategory)
              nextParams.set("category", nextCategory)
            else 
              nextParams.delete("category")
            setSearchParams(nextParams);
          }}
          options={[
            { value: "", label: "All Categories" },
            ...categories.map((category) => ({
              value: category.id,
              label: category.name,
            })),
          ]}
        />
        <CustomDropdown
          label="Subcategory"
          value={subcategoryId}

          onChange={(nextSubcategory) => {
            setVisibleCount(PAGE_SIZE);
            setSubcategoryId(nextSubcategory);

            const nextParams = new URLSearchParams(searchParams);
            nextParams.delete("subcategory");
            if (nextSubcategory)
              nextParams.set("subcategory", nextSubcategory)
            else 
              nextParams.delete("subcategory")
            setSearchParams(nextParams);
          }}
          options={[
            { value: "", label: "All Subcategories" },
            ...visibleSubcategories.map((subcategory) => ({
              value: subcategory.id,
              label: subcategory.name,
            })),
          ]}
        />
        <CustomDropdown
          label="Sort by"
          value={sortBy}

          onChange={(nextSort) => {
            setVisibleCount(PAGE_SIZE);
            setSortBy(nextSort);
          }}
          options={[
            { value: "newest", label: "Newest" },
            { value: "oldest", label: "Oldest" },
            { value: "price-low", label: "Price: Low to High" },
            { value: "price-high", label: "Price: High to Low" },
          ]}
        />
      </aside>

      <section className="products">
        <p className="results-count">
          Showing {visibleListings.length} of {filteredAndSortedListings.length} products
        </p>

        <div className="product-grid">
          {visibleListings.map((listing, index) => {
            const cover = listing.cover_photo?.image;
            const hover = listing.hover_photo?.image || cover;

            return (
              <Link to={`/product/${listing.product}`} state={{ listing }} className="product-card-link" key={listing.id ?? `generated-${listing.product}-${index}`}>
                  <article
                  className="product-card"
                  key={listing.id ?? `generated-${listing.product}-${index}`}
                >
                  <div className="product-image">
                    {cover && (
                      <img
                        src={cover}
                        alt={listing.title}
                        className="cover-image"
                      />
                    )}
                    {hover && (
                      <img
                        src={hover}
                        alt=""
                        aria-hidden="true"
                        className="hover-image"
                      />
                    )}
                  </div>
                  <h3>{listing.title}</h3>
                  <div className="listing-price">
                    {listing.sale_price != null ? (
                      <>
                        <span className="sale-price">
                          ${Number(listing.sale_price).toFixed(2)}
                        </span>
                        <span className="regular-price">
                          ${Number(listing.price).toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span>${Number(listing.price).toFixed(2)}</span>
                    )}
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
        <p className="count-above-button">
          Showing {visibleListings.length} of {filteredAndSortedListings.length} products
        </p>
        {visibleCount < filteredAndSortedListings.length && (
          <button
            className="load-more"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + PAGE_SIZE, filteredAndSortedListings.length)
              )
            }
          >
            Load More
          </button>
        )}
      </section>
    </main>
  );
}
