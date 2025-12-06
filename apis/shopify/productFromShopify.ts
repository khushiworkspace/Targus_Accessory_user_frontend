import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;

export const getSingleProductFromShopify = async (
  id: any,
  regionId: any,
  selectedLanguage: any
) => {
  return await axios.get(
    `${BASE_URL}/product/getSingleProductFromShopify/${id}?regionId=${regionId}&languageId=${selectedLanguage}`
  );
};
