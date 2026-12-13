import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 

let listingsPromise;

export function getListings() {
    if (!listingsPromise) {
        const listingsUrl = `${API_ENDPOINTS.products}/listings/`;

        listingsPromise = axios.get(listingsUrl)
            .then((response) => response.data)
            .catch((error) => {
                listingsPromise = undefined;
                throw error;
            });
    }

    return listingsPromise;
}