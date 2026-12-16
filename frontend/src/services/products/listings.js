import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 
import { cachedRequest } from "../apiCache";

let listingsPromise;
let salesListingsPromise;
let seasonalListingsPromise;

function getListings(url, promise) {
    if (!promise) {
        promise = axios.get(url)
            .then((response) => response.data)
            .catch((error) => {
                promise = undefined;
                throw error;
            });
    }
    return promise;
}

export function getAllListings() {
    return cachedRequest("listings", () => {
        return getListings(`${API_ENDPOINTS.products}/listings/`, listingsPromise);
    });
}

export function getSalesListings() {
    return cachedRequest("sales-listings", () => {
        return getListings(`${API_ENDPOINTS.products}/sale-listings/`, salesListingsPromise);
    });
}

export function getSeasonalListings() {
    return cachedRequest("seasonal-listings", () => {
        return getListings(`${API_ENDPOINTS.products}/seasonal-listings/`, seasonalListingsPromise);
    });
}