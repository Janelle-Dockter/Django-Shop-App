import Listings from "./Components/Listings";
import SalesPageBanner from "./Components/SalesPageBanner"
import { getSalesListings } from "../../../services/products/listings";

export default function SalesPage() {
  return (
    <div className="page-border">
      <SalesPageBanner/>
      <Listings fetchListings={getSalesListings} />
    </div>
  );
}