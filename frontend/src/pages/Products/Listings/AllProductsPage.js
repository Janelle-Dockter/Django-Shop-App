import Listings from "./components/Listings";
import { getAllListings } from "../../../services/products/listings";

export default function AllProductsPage() {
  return <Listings fetchListings={getAllListings} />;
}