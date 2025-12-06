import axios from "axios";
import { getClientLatLong } from "../apis/latlong/latlong";
import { handleDecryptData } from "../utils/dycryption";
import router from "next/router";

export const sendHeightToParent = () => {
  if (window.parent !== window) {
    
    setTimeout(async () => {
      const BASE_URL = process.env.NEXT_APP_API_URL;
      const { regionId } = router.query;
      const response = await getClientLatLong("");

      const decryptedObjectForlatlong = handleDecryptData(response.data.data);
      let regionAccessoryFinderPage = [];
      if(decryptedObjectForlatlong){
        const apiUrl = regionId
        ? `${BASE_URL}/regions/translations/${regionId}?latitude=${decryptedObjectForlatlong.latitude}&longitude=${decryptedObjectForlatlong.longitude}` : `${BASE_URL}/regions/translations/undefined?languageId=&latitude=${decryptedObjectForlatlong.latitude}&longitude=${decryptedObjectForlatlong.longitude}`;
        
        const regionresponse = await axios.get(apiUrl);
        const decryptedObjectForRegion = handleDecryptData(regionresponse?.data?.data);
        console.log(decryptedObjectForRegion, "decryptedObject");
        if(decryptedObjectForRegion){
          regionAccessoryFinderPage = Array.isArray(decryptedObjectForRegion.region.accessoryFinderPage)? decryptedObjectForRegion.region.accessoryFinderPage : []
        }
      }

      const mainContent = document.getElementById('__next'); 
      const height = mainContent ? mainContent.offsetHeight : document.body.scrollHeight;
      // console.log('Sending content height:', height);
      if(regionAccessoryFinderPage.length > 0){
        regionAccessoryFinderPage.map((item: any) => {
          window.parent.postMessage({ type: 'setHeight', height }, item); 
        });
      }
    }, 100);
  }
};
