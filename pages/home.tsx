import CustomStepper from "./QuizComponent";
import { quizText } from "../TotalStrings";
import "../app/globals.css";
import SearchComponent from "./SearchComponent";
import CarouselComponent from "./CarouselComponent";
import "./style.css";
import { TranslationContext } from "../components/TranslationProvider/TranslationProvider";
import { use, useContext, useEffect, useState } from "react";
import { getTranslation } from "../utils";
import { useRouter } from "next/router";
import ProductDetails from "./ProductDetails";
import AboutUsSection from "./AboutUsSection";

const Home = ({ initialAccessoryType, initialSubcategories }: any) => {
  const BASE_URL = process.env.NEXT_APP_API_URL;
  const {
    translations,
    regionList,
    setRegionList,
    setTranslations,
    selectedLanguage,
  }: {
    translations: any;
    regionList: any;
    setRegionList: any;
    setTranslations: any;
    selectedLanguage: any;
  } = useContext(TranslationContext);
  // const [languages, setLanguages] = useState(regionList.language);
  const [tempRender, setTempRender] = useState(true);

  const router = useRouter();
  const { rid, isretailer, id } = router.query;

  useEffect(() => {
    setTempRender(isretailer == "true" && rid != "" && rid != undefined);
  }, [rid, isretailer]);

  return (
    <div>
      {tempRender ? (
        // <div>
        //   <SearchComponent />
        // </div>
        null
      ) : (
        <div>
          {/* <div>
            <SearchComponent />
          </div> */}
          {/* https://app.asana.com/1/9635333293746/project/1211175526498365/task/1211430553310287   according to ticket */}
         {(process.env.ENVIRONMENT == 'development') &&  
         <div className="carousel-section">
            <h2 className="text-center mb-10">
              {getTranslation(quizText.categoryTitle, translations)}
            </h2>
            <CarouselComponent
              initialSubcategories={initialSubcategories}
              currentlanguage={selectedLanguage}
            />
          </div>}
          {/* https://app.asana.com/0/1209560100081012/1209774860628842    according to ticket */}

          {(process.env.ENVIRONMENT == 'development') && 
            <div className="stepper-section">
              <div className="container">
                <h2 className="text-center mb-10">
                  {getTranslation(quizText.quizTitle, translations)}
                </h2>
                {/* <p className="text-center quiz-description">
                  {getTranslation(quizText.quizDescription, translations)}
                </p> */}
              </div>
              {/* <TranslationProvider> */}
              <CustomStepper initialAccessoryType={initialAccessoryType} />
              {/* </TranslationProvider> */}
            </div>
    }
          
          <div className="about-contactus-section">
            <div className="container">
              <AboutUsSection />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
