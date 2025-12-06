import React, { useContext, useEffect, useState } from "react";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";
import axios from "axios";
import "../../pages/style.css";
import { toast } from "react-toastify";
import Spinner from "../Spinner";
import LanguageAccordion from "../Accordion/LanguageAccordion";
import { getDecryptedItem, handleDecryptData, setEncryptedItem } from "../../utils/dycryption";
import { useParentOrigin } from "../../utils/useParentUrl";


const Language = () => {
  const BASE_URL = process.env.NEXT_APP_API_URL;
  const {
    translations,
    regionList,
    setRegionList,
    setTranslations,
    setSelectedLanguage,
    selectedLanguage,
  }: {
    translations: any;
    regionList: any;
    setRegionList: any;
    setTranslations: any;
    setSelectedLanguage: any;
    selectedLanguage: any;
  } = useContext(TranslationContext);

  console.log("regionList in language component", regionList.regionName);
  const [languages, setLanguages] = useState(regionList.language);
  const [languageSelectLoading, setLanguageSelectLoading] = useState(false);
  const [currentSelectedId, setCurrentSelectedId] = useState("");
  const [selectedLanguageName, setSelectedLanguageName] = useState(""); // Added state to store selected language name
  const parentOrigin = useParentOrigin();

  const getLangCode = (url: string) => {
    try {
      const hostname = new URL(url).hostname; // e.g. "eu.targus.com"
      const subdomain = hostname.split(".")[0]; // e.g. "eu"
      return /^[a-z]{2}$/i.test(subdomain) ? subdomain.toLowerCase() : null;
    } catch (error) {
      return null; // invalid URL
    }
  }

  const getLanguageByLangCode = async(code: any) => {
    const langArray = ['en', 'zh', 'fr', 'es', 'hi', 'ko', 'ja', 'de','ar', 'it','pt'];
    if(!langArray.includes(code)){
      code = 'en';
    }
    const responseLang = await axios.get(
      `${BASE_URL}/regions/getLanguageByCode/${code}`
    ); // Use the region variable in the URL
    
    if (responseLang.data.status) {
      const decryptedObject = handleDecryptData(responseLang?.data?.data);
      handleTranslation(decryptedObject._id);
    }
  }

  useEffect(() => {

    setLanguages(regionList.language);
  }, [regionList]);

  useEffect(() => {
    if(regionList.regionName == 'Europe' || regionList.regionName == 'Canada'){
      const getLangCodeId = getLangCode(parentOrigin);
      getLanguageByLangCode(getLangCodeId);
    }

  }, [selectedLanguageName]);


  useEffect(() => {
    const language = languages?.find((lang: any) => lang._id === selectedLanguage);
    if (language) {
      setSelectedLanguageName(language.languageName);
    }
  }, [selectedLanguage, languages]);


  const handleTranslation = async (id: any) => {
    setCurrentSelectedId(id);
    setLanguageSelectLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}/regions/translations/${regionList._id}?languageId=${id}`
      ); // Use the region variable in the URL
      
      if (response.data.status) {
        const decryptedObject = handleDecryptData(response?.data?.data);
        setTranslations(decryptedObject?.regionsTranslations);
        setRegionList(decryptedObject?.region);
        setSelectedLanguage(id);
        setEncryptedItem("selectedLanguage", JSON.stringify(id));
        //localStorage.setItem("selectedLanguage", JSON.stringify(id));
      }
    } catch (error) {
      toast.error("Error fetching translations");
    } finally {
      setLanguageSelectLoading(false);
    }
  };

  const remainingLanguages = languages?.filter((language:any) => language._id !== selectedLanguage);

  return (
    <div className="bottom-language-accordion">
      {regionList && regionList.regionName !== 'Europe' && regionList.regionName !== 'Canada' && (<LanguageAccordion
        title={selectedLanguageName ? selectedLanguageName : "English"} // Dynamically pass the selected language name as title
        opened={false}
        htmlContent={
          <>
            {remainingLanguages?.map((language: any) => (
              <h6
                style={{
                  fontSize: "15px",
                  cursor: "pointer",
                  padding: "5px 10px",
                  fontWeight:
                    selectedLanguage === language._id ? "bold" : "normal",
                }}
                className="hover:bg-gray-200 flex"
                onClick={() => handleTranslation(language._id)}
                key={language.languageName}
              >
                {language.languageName}
                {currentSelectedId === language._id && languageSelectLoading ? (
                  <div className="ml-3"><Spinner /></div> 
                ) : null}
              </h6>
            ))}
          </>
        }
      />)}
    </div>
  );
};

export default Language;
