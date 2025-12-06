import React, { useContext } from "react";
import Image from "next/image";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";

type TTooltipContentProps = {
  handleCloseSearchList: any;
};

const TooltipContent = ({ handleCloseSearchList }: TTooltipContentProps) => {
  const { translations } = useContext(TranslationContext);
  return (
    <div className="banner-tooltip">
      <div className="uppercase close-icon" onClick={handleCloseSearchList}>
        Close{" "}
        <Image
          className="object-cover ms-2"
          alt="close"
          src={"/assets/images/close-icon.png"}
          width={30}
          height={30}
        />
      </div>

      <h3 className="font-bold uppercase search-list-h3">
        {getTranslation(quizText.promptContent1, translations)}
      </h3>
      <div className="py-3 font-bold">
      {getTranslation(quizText.promptContent2, translations)}
      </div>
      <div className="py-3 font-bold">
      {getTranslation(quizText.promptContent3, translations)}
      </div>
      <div className="py-3 font-bold">
      {getTranslation(quizText.promptContent4, translations)}
      </div>
      <div className="py-3 font-bold">
        Product Name : <span className="green">[HP Elitebook G8]</span> or Model
        Number: <span className="green">[389J8PA]</span>#ABG
      </div>
      <div className="py-3 font-bold">
        Lenovo ThinkPad <span className="green">[X1 Yoga]</span> 6th Gen or
        Type: <span className="green">[20XY]</span> or MTM:{" "}
        <span className="green">[20XY]</span>000QAU
      </div>
      <div className="py-3 font-bold">
        Dell Latitude <span className="green">[7430]</span> 2-in-1 not Service
        Tag GG2FT2
      </div>
      <div className="py-3 font-bold">
        MacBook Pro <span className="green">[16-inch], [2021] [MK183]xx</span>/A
      </div>
      <div className="py-3 font-bold">
        Acer TravelMate TM <span className="green">[XS14]-</span>
        51T-59GH not MODEL NO. N17W3
      </div>
    </div>
  );
};

export default TooltipContent;
