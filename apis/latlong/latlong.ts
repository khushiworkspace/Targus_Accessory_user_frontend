import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;

const LatLong_URL = BASE_URL + "/ip-info";

export const getClientLatLong = (ipaddress: string) => {
  return axios.get(LatLong_URL+ `?ipaddress=${ipaddress}`);
};
