import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 
import { cachedRequest } from "../apiCache";

let subpagePromise;

export function getAllSubpages() {
    return cachedRequest("subpages", () => {
        if (!subpagePromise) {
            subpagePromise = axios.get(`${API_ENDPOINTS.info}/subpages/`)
                .then((response) => response.data)
                .catch((error) => {
                    subpagePromise = undefined;
                    throw error;
                });
        }
        return subpagePromise;
    });
}