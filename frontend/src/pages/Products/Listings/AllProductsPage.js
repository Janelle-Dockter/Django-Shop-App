import Listings from "./Listings";
import { getSeasonalListings } from "../../../services/products/listings";

export default function AllProductsPage() {
  return <Listings fetchListings={getSeasonalListings} />;
}