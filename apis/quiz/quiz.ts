import axios from "axios";

const BASE_URL = process.env.NEXT_APP_API_URL;
const QUIZ_GET_URL = BASE_URL + "/quiz";
const ACCESSORY_COMPATIBLE_URL = BASE_URL + "/accessory/accessories-mapping"


export const getQuiz = (regionId:any, latitude:number,longitude:number ) => {
  let url = QUIZ_GET_URL;
  if (regionId) {
    url += `?regionId=${regionId}`;
  }
  else {
    url += `?longitude=${longitude}&latitude=${latitude}`;
  }
  return axios.get(url);
};
export const getMappedAccessory = (payload: any) => {
  return axios.post(ACCESSORY_COMPATIBLE_URL , payload);
};