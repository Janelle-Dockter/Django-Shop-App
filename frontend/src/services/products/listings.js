import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 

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
    return getListings(`${API_ENDPOINTS.products}/listings/`, listingsPromise);
}

export function getSalesListings() {
    return getListings(`${API_ENDPOINTS.products}/listings/`, listingsPromise);
    //const listingsUrl = `${API_ENDPOINTS.products}/sales-listings/`; 
}

export function getSeasonalListings() {
    return getListings(`${API_ENDPOINTS.products}/listings/`, listingsPromise);
    //const listingsUrl = `${API_ENDPOINTS.products}/seasonal-listings/`;
}