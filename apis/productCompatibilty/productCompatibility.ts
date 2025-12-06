import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;
const PRODUCT_GET_URL = BASE_URL + "/product";
const PRODUCT_COMPATIBILTY_URL = BASE_URL + "/product/mapping";

// http://localhost:3001/api/v1/product/mapping?productId=64df11f7a36f1d35eaf28192&regionId=64b1164cf7adfce7d05b17b4

// http://localhost:3001/api/v1/product/mapping?productId=64df11f7a36f1d35eaf28192&regionId=64b1164cf7adfce7d05b17b4&retailerId=6515154429604cc0e41089b9&page=1&pageSize=10

export const getProduct = (searchParams?: string) => {
  return axios.get(PRODUCT_GET_URL + "?" + searchParams, { timeout: 120000 });
};

export const getSingleProduct = (productid: string) => {
  return axios.get(PRODUCT_GET_URL + "/" + productid);
};

export const getSingleProductCompatibility = (searchParams: any) => {
   const requestBody = {
    productName: searchParams.productName,
    productId: searchParams.productId,
    regionId: searchParams.regionId,
    retailerId: searchParams.retailerId,
    page: parseInt(searchParams.page || '1'),
    pageSize: parseInt(searchParams.pageSize || '12'),
    subcategory: searchParams.subcategory,
    casesSubcategory: searchParams.casesSubcategory,
    activeDynamicFilters: searchParams.activeDynamicFilters,
  };
  return axios.post(PRODUCT_COMPATIBILTY_URL, requestBody, { timeout: 120000 });
};

export const getQuizProductsList = (
  page: number,
  subcategory: any,
  region: any
) => {
  return axios.get(
    `${BASE_URL}/accessory?page=${page}&region=${region}&limit=10&subcategory=${subcategory}`
  );
};
