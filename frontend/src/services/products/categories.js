import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 

let categoriesPromise;

export function getCategories() {
    if (!categoriesPromise) {
        const categoriesUrl = `${API_ENDPOINTS.products}/categories/`;
        const subcategoriesUrl = `${API_ENDPOINTS.products}/subcategories/`;

        categoriesPromise = Promise.all([
            axios.get(categoriesUrl),
            axios.get(subcategoriesUrl),
        ]).then(([categoriesResponse, subcategoriesResponse]) => ({
            categories: categoriesResponse.data,
            subcategories: subcategoriesResponse.data,
        })).catch((error) => {
            categoriesPromise = undefined;
            throw error;
        });
    }

    return categoriesPromise;
}