import axios from "axios";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  FC,
  ReactNode,
  useEffect,
} from "react";

import { useRouter } from "next/router";
import { toast } from "react-toastify";
import { json } from "stream/consumers";
import {
  getDecryptedItem,
  handleDecryptData,
  setEncryptedItem,
} from "../../utils/dycryption";
import { getClientLatLong } from "../../apis/latlong/latlong";

// Define the initial context state
const initTranslationContextPropsState = {
  translations: [], // Initialize as an array
  regionList: {},
  setRegionList: (regionList: any) => { },
  setTranslations: (translation: any) => { },
  retailer: {},
  setRetailer: (retailer: any) => { },
  selectedLanguage: "",
  setSelectedLanguage: (language: any) => { },
  urlConfirguration: {},
  setUrlConfiguration: (config: any) => { },
  renderRetailer: false, // Initialize as false
  setRenderRetailer: (value: any) => { }, // Placeholder function
  contextLoader: false, // Initialize as false
  setContextLoader: (value: any) => { }, // Placeholder function
};

// Create the TranslationContext
const TranslationContext = createContext(initTranslationContextPropsState);

// Define a provider for the TranslationContext
const TranslationProvider: FC<{
  children: ReactNode;
}> = ({ children }) => {
  // Inside your component
  const router = useRouter();

  const { regionId, rid, isretailer } = router.query;

  const BASE_URL = process.env.NEXT_APP_API_URL;

  // Fetch translations logic here...
  const [translations, setTranslations] = useState([]);
  const [regionList, setRegionList] = useState<any>({});
  const [retailer, setRetailer] = useState<any>({});
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [urlConfirguration, setUrlConfiguration] = useState({});
  const [renderRetailer, setRenderRetailer] = useState(true);
  const [contextLoader, setContextLoader] = useState(false);
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);

  useEffect(() => {
    // Save data to local storage whenever they change
    setEncryptedItem("translations", JSON.stringify(translations));

    //localStorage.setItem("translations", JSON.stringify(translations));

    // const storedSelectedLanguage = localStorage.getItem("selectedLanguage");
    const storedSelectedLanguage = getDecryptedItem("selectedLanguage");
    const parsedSelectedLanguage = storedSelectedLanguage
      ? JSON.parse(storedSelectedLanguage)
      : null;

    if (!parsedSelectedLanguage) {
      // localStorage.setItem(
      //   "selectedLanguage",
      //   JSON.stringify(selectedLanguage)
      // );
      setEncryptedItem("selectedLanguage", JSON.stringify(selectedLanguage));
    } else {
      setSelectedLanguage(parsedSelectedLanguage);
    }

    if (regionList && regionList?.language) {
      // localStorage.setItem("regionList", JSON.stringify(regionList));
      setEncryptedItem("regionList", JSON.stringify(regionList));
    }
  }, [translations, regionList?.language]);

  useEffect(() => {
    setUrlConfiguration({ regionId, rid, isretailer });
  }, [regionId, rid, isretailer]);

  useEffect(() => {
    if (isretailer === undefined) {
      localStorage.setItem("isretailer", JSON.stringify(false));
      setRenderRetailer(false);
    } else {
      localStorage.setItem("isretailer", JSON.stringify(true));
    }
  }, [isretailer]);

  useEffect(() => {
    const storedIsRetailer = localStorage.getItem("isretailer");
    if (storedIsRetailer !== null) {
      const parsedIsRetailer = JSON.parse(storedIsRetailer) === true;
      if (parsedIsRetailer) {
        setRenderRetailer(true);
      } else {
        setRenderRetailer(false);
      }
    } else {
    }
  }, [retailer]);

  useEffect(() => {
    async function fetchRetailer() {
      setContextLoader(true);
      try {
        const response = await axios.get(`${BASE_URL}/retailer/${rid}`); // Use the region variable in the URL
        const decryptedResponse = handleDecryptData(response?.data?.data);

        if (response.data.status) {
          setRetailer(decryptedResponse);
          //setRetailer(response?.data?.data);
          localStorage.setItem(
            "retailerData",
            JSON.stringify(response?.data?.data)
          );
        }
      } catch (error) {
        console.error("Error fetching translations:", error);
      } finally {
        setContextLoader(false);
      }
    }

    isretailer && fetchRetailer();
  }, [isretailer]);

  // Construct the context value
  const contextValue = useMemo(() => {
    return {
      translations,
      regionList,
      setTranslations,
      retailer,
      setRetailer,
      setRegionList,
      selectedLanguage,
      setSelectedLanguage,
      urlConfirguration,
      setUrlConfiguration,
      renderRetailer,
      setRenderRetailer,
      contextLoader,
      setContextLoader,
    };
  }, [
    translations,
    regionList,
    retailer,
    selectedLanguage,
    urlConfirguration,
    renderRetailer,
    contextLoader,
  ]);

  useEffect(() => {
    //make another api call to get location for ip address
    const fetchLocationInfo = async () => {
      try {


        let localStorageData = localStorage.getItem("latlong");
        if (localStorageData) {
          const parsedLocalStorageData = JSON.parse(localStorageData);

          const decryptedObjectForlocalLatlong = handleDecryptData(parsedLocalStorageData);
          let response = await getClientLatLong(decryptedObjectForlocalLatlong.ip);
          const decryptedObjectForlatlong = handleDecryptData(response.data.data);
          if (!decryptedObjectForlatlong.isIPSame) {

            localStorage.setItem("latlong", JSON.stringify(response.data.data));
            localStorage.setItem("latlong decrypted", JSON.stringify(decryptedObjectForlatlong));
            setLatitude(decryptedObjectForlatlong.latitude);
            setLongitude(decryptedObjectForlatlong.longitude);
          } else {

            setLatitude(decryptedObjectForlocalLatlong.latitude);
            setLongitude(decryptedObjectForlocalLatlong.longitude);
          }


        } else {
          let response = await getClientLatLong("1");
          localStorage.setItem("latlong", JSON.stringify(response.data.data));
          const decryptedObjectForlatlong = handleDecryptData(response.data.data);

          localStorage.setItem("latlong decrypted", JSON.stringify(decryptedObjectForlatlong));
          setLatitude(decryptedObjectForlatlong.latitude);
          setLongitude(decryptedObjectForlatlong.longitude);
        }




      } catch (error) {
        console.error("Error fetching location data:", error);
      }
    };

    fetchLocationInfo();
  }, []);

  useEffect(() => {
    //localStorage.removeItem("selectedLanguage");
    async function fetchTranslations() {
      setContextLoader(true);
      // const storedRegionList = localStorage.getItem("regionList");
      const storedRegionList = getDecryptedItem("regionList");
      const parsedStoredRegionList = storedRegionList
        ? JSON.parse(storedRegionList)
        : null;
      const storedSelectedLanguage = getDecryptedItem("selectedLanguage");
      const parsedSelectedLanguage = storedSelectedLanguage
        ? JSON.parse(storedSelectedLanguage)
        : null;
      // let newRegionId = regionId ? regionId : parsedStoredRegionList?._id;

      const apiUrl = !regionId
        ? `${BASE_URL}/regions/translations/undefined?languageId=${parsedSelectedLanguage}&latitude=${latitude}&longitude=${longitude}`
        : regionId === parsedStoredRegionList?._id
          ? `${BASE_URL}/regions/translations/${parsedStoredRegionList?._id}?languageId=${parsedSelectedLanguage}&latitude=${latitude}&longitude=${longitude}`
          : `${BASE_URL}/regions/translations/${regionId}?latitude=${latitude}&longitude=${longitude}`;

      try {
        const response = await axios.get(apiUrl);
        const decryptedObject = handleDecryptData(response?.data?.data);
        if (response.data.status) {
          const storedTranslations = getDecryptedItem("translations");
          const parsedTranslations = storedTranslations
            ? JSON.parse(storedTranslations)
            : null;

          setRegionList(decryptedObject?.region);

          //this condition will not default to 0th element of translations
          //this will maintain translations in same region refresh

          if (storedRegionList === JSON.stringify(decryptedObject?.region)) {
            if (
              (parsedTranslations && parsedTranslations?.length <= 0) ||
              !parsedTranslations ||
              storedTranslations !==
              JSON.stringify(decryptedObject?.regionsTranslations)
            ) {
              setTranslations(decryptedObject?.regionsTranslations);
            }
          } else {
            setTranslations(decryptedObject?.regionsTranslations);

            setEncryptedItem(
              "translations",
              JSON.stringify(decryptedObject?.regionsTranslations)
            );
          }
          if (storedRegionList === JSON.stringify(decryptedObject?.region)) {
            if (
              !parsedSelectedLanguage ||
              decryptedObject?.region?.language?.filter(
                (e: any) => e?._id == parsedSelectedLanguage
              )?.length == 0
            ) {
              setSelectedLanguage(
                decryptedObject?.region?.language?.[`0`]?._id
              );

              await setEncryptedItem(
                "selectedLanguage",
                JSON.stringify(decryptedObject?.region?.language?.[`0`]?._id)
              );
            }
          } else {
            setSelectedLanguage(decryptedObject?.region?.language?.[`0`]?._id);

            setEncryptedItem(
              "selectedLanguage",
              JSON.stringify(decryptedObject?.region?.language?.[`0`]?._id)
            );
          }
        }
      } catch (error) {
        // console.error("Error fetching translations:", error);
        toast.error("Error fetching translations");
      } finally {
        setContextLoader(false);
      }
    }

    latitude != 0 && longitude != 0 && fetchTranslations();
  }, [latitude, longitude]);

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
};

export { TranslationProvider, TranslationContext };
