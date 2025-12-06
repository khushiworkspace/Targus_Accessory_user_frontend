import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;
const CONTACT_US_URL = BASE_URL + "/lead";

export const sendContactusInfo = (payload: any) => {
    return axios.post(CONTACT_US_URL , payload);
  };