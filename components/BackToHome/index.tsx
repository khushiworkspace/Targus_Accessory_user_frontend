import React, { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";
import { quizText } from "../../TotalStrings";
import { getTranslation } from "../../utils";


const BackToHomePage = () => {

    const {regionList, translations} = useContext(TranslationContext);
    const {_id: regionId}: any = regionList;
    const urlToOpen = regionId ? `/?regionId=${regionId}` : "/"

  return (
    <Link 
    className="BackToHomePageLink"
    href={urlToOpen}
    style={{display:"flex", alignItems:"center", fontWeight:"bold"}}
    >
      <Image
        className="object-cover me-2"
        style={{transform:"rotate(180deg)"}}
        alt="icon"
        src={"/assests/images/right-arrow.png"}
        width={20}
        height={20}
      />
      {getTranslation(quizText.backToHomePage, translations)}
    </Link>
  );
};

export default BackToHomePage;
