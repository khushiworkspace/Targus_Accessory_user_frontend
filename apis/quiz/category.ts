import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;
const SUBCATEGORY_GET_URL = BASE_URL + "/subcategories";

export const getSubCategory = () => {
  return axios.get(`${SUBCATEGORY_GET_URL}?isProductSubcategory=false`);
};
