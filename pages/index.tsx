import Home from "./home";
import { getQuiz } from "../apis/quiz/quiz";
import { getSubCategory } from "../apis/quiz/category";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { getDecryptedItem, handleDecryptData } from "../utils/dycryption";
import { getClientLatLong } from "../apis/latlong/latlong";

export const getServerSideProps = async (context: any) => {
  const { query } = context;
  const { regionId, latitude, longitude, country }: any = query;
  const { req } = context;
  let initialSubcategoriesFromServer;

  try {
    const responseSubcategories = await getSubCategory();
    const decryptedObject = handleDecryptData(
      responseSubcategories?.data?.data
    );

    if (responseSubcategories?.data?.status) {
      initialSubcategoriesFromServer = decryptedObject?.data;
    }
    return {
      props: {
        initialSubcategoriesFromServer: initialSubcategoriesFromServer || [],
      },
    };
  } catch {
    return {
      props: {
        initialSubcategoriesFromServer: [],
      },
    };
  }
};

const Index = ({ initialSubcategoriesFromServer }: any) => {
  const [initialAccessoryType, setInitialAccessoryType] = useState([]);
  //const [initialSubcategories, setInitialSubcategories] = useState([]);
  const [ipAddress, setIpAddress] = useState("");
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const router = useRouter();
  const { query } = router;
  const { regionId } = query;

  // useEffect(() => {
  //   //call this fetch api to get ip address
  //   fetch("https://api.ipify.org?format=json")
  //     .then((response) => response.json())
  //     .then((data) => setIpAddress(data.ip))
  //     .catch((error) => console.log("error", error));
  // }, []);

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
    // Fetch initial accessory types and subcategories
    const fetchData = async () => {
      try {
        //const responseSubcategories = await getSubCategory();
        const responseQuiz = await getQuiz(regionId, latitude, longitude);
        //const decryptedObject = handleDecryptData(responseSubcategories?.data?.data);
        const decryptedObjectForQuiz = handleDecryptData(
          responseQuiz?.data?.data
        );
        if (responseQuiz?.data?.status) {
          setInitialAccessoryType(decryptedObjectForQuiz?.data);
        }

      } catch (error: any) {
        // Handle errors during data fetching
        console.error("Error fetching data:", error);
        toast.error(error);
      }
    };

    latitude != 0 && longitude != 0 && fetchData();
  }, [regionId, latitude, longitude]);

  return (
    <div>
      <Home
        initialAccessoryType={initialAccessoryType}
        initialSubcategories={initialSubcategoriesFromServer}
      />
    </div>
  );
};

export default Index;
