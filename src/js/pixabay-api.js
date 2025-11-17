import axios from "axios";

const API_KEY = "53253736-a3cf91f55509a87605f2e1ca6";
const BASE_URL = "https://pixabay.com/api/";

export async function fetchImages(query, page, perPage) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: true,
    page,
    per_page: perPage,
  };

  const response = await axios.get(BASE_URL, { params });

  return response.data;
}
