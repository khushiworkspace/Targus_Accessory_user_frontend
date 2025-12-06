import React, { useContext } from "react";
import Image from "next/image";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";

type TNoDataFoundProps ={
  height?: any;
  width?:any;
}

const NoDataFound = ({height, width}: TNoDataFoundProps) => {
  const {
    translations
  }: {
    translations: any;
  } = useContext(TranslationContext);
  return (
    <>
      <div className="flex justify-center flex-col">
        <Image
          className="mb-5"
          alt="icon"
          src={"/assets/images/noDataFound.svg"}
          width={width? width: 150}
          height={height? height: 100}
        />
    
     
      <p className="text-center" style={{ fontSize: "25px" }}>
      {getTranslation(quizText.noDataFound, translations)}
      </p>
      </div>
    </>
  );
};

export default NoDataFound;
