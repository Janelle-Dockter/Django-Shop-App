import Listings from "./Listings";
import { getSalesListings } from "../../../services/products/listings";

export default function SeasonalPage() {
  return <Listings fetchListings={getSalesListings} />;
}