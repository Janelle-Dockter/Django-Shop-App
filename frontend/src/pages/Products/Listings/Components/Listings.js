import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getCategories } from "../../../../services/products/categories";
import "./Listings.css";

export default function Listings({ fetchListings, onLoadingChange }) {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "";
  const subcategoryParam = searchParams.get("subcategory") ?? "";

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

  const visibleListings = useMemo(() => {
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

        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={categoryId}
          onChange={(event) => {
            setCategoryId(event.target.value);
            setSubcategoryId("");
          }}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>

        <label htmlFor="subcategory">Subcategory</label>
        <select
          id="subcategory"
          value={subcategoryId}
          onChange={(event) => setSubcategoryId(event.target.value)}
        >
          <option value="">All Subcategories</option>
          {visibleSubcategories.map((subcategory) => (
            <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>
          ))}
        </select>

        <label htmlFor="sort">Sort by</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </aside>

      <section className="products">
        <p className="results-count">
          {visibleListings.length} listings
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
      </section>
    </main>
  );
}
