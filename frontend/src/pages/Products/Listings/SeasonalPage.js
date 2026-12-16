import Listings from "./Listings";
import SeasonalPageBanner from "./Components/SeasonalPageBanner"
import { getSalesListings } from "../../../services/products/listings";

export default function SeasonalPage() {
  return (
    <div className="page-border">
      <SeasonalPageBanner/>
      <Listings fetchListings={getSalesListings} />
    </div>
  )
}