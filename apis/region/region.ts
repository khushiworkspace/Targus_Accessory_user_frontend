import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;
const REGION_GET_URL = BASE_URL + "/regions";

export const getRegion = (searchParams?: string) => {
    return axios.get(REGION_GET_URL + "?" + searchParams);
  };