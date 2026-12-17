import { useMemo, useCallback, useState } from 'react';
import Listings from "./components/Listings";
import SeasonalPageBanner from "./components/SeasonalPageBanner"
import { getSeasonalListings } from "../../../services/products/listings";
import './ListingsPage.css';

export default function SeasonalPage() {
  const [isLoaded, setIsLoaded] = useState({
    banner: false,
    products: false
  });

  const markLoaded = useCallback((component, loaded) => {
    setIsLoaded((previous) => ({ ...previous, [component]: loaded }));
  }, []);

  const loadingHandlers = useMemo( () => ({
    banner: (loaded) => markLoaded('banner', loaded),
    products: (loaded) => markLoaded('products', loaded),
  }), [markLoaded]);

  const allLoaded = Object.values(isLoaded).every(Boolean);
  
  return (
    <div className="page-border" style={{ visibility: allLoaded ? "visible" : "hidden" }}>
      <SeasonalPageBanner onLoadingChange={loadingHandlers.banner} />
      <Listings fetchListings={getSeasonalListings} onLoadingChange={loadingHandlers.products} />
    </div>
  )
}