import axios from "axios";
import { API_ENDPOINTS } from "../../config"; 

export async function getProduct(id) {
  const response = await axios.get(`${API_ENDPOINTS.products}/product/${encodeURIComponent(id)}/`);

  return response.data;
}