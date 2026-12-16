import Listings from "./Components/Listings";
import SeasonalPageBanner from "./Components/SeasonalPageBanner"
import { getSeasonalListings } from "../../../services/products/listings";

export default function SeasonalPage() {
  return (
    <div className="page-border">
      <SeasonalPageBanner/>
      <Listings fetchListings={getSeasonalListings} />
    </div>
  )
}