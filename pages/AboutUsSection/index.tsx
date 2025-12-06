import React, { useContext, useState } from "react";
import Link from "next/link";
import "./AboutUs.css";
import "../style.css";
import Select from "../../components/Select";
import { TOptionType } from "../../components/Select/SelectType";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";

const AboutUsSection = () => {
  const { regionList, translations } = useContext(TranslationContext);
  const {_id: regionId} : any = regionList;
  const contactUsUrl = `/ContactUs`;
  const aboutUsUrl = `/Aboutus/${regionId}`
  return (
    <>
      <div className="aboutus">
        <div className="aboutus-txt">
          <h3 className="heading-type3" style={{fontSize: "34px"}}>
           {getTranslation(quizText.aboutText, translations)}
          </h3>
        </div>
        <div className="about-btns">
          {/* <a className="primary-btn" href={aboutUsUrl}>
          {getTranslation(quizText.aboutUs, translations)}
          </a> */}
          <Link
            className="primary-btn ms-4"
            href={{ pathname: contactUsUrl, query: regionList }}
          >
          {getTranslation(quizText.contactUs, translations)}
          </Link>
        </div>
      </div>
    </>
  );
};

export default AboutUsSection;
