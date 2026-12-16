import Listings from "./Listings";
import { getSalesListings } from "../../../services/products/listings";

export default function SalesPage() {
  return <Listings fetchListings={getSalesListings} />;
}