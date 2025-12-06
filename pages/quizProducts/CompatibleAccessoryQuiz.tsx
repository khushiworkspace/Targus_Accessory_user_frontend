import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import BuyFrom from "../../components/Buttons/BuyFrom";
import { useRouter } from "next/router";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { getTranslation, handleTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";

type TSingleProductProps = {
  accessories: any;
  retailerTemp2: any;
};

const CompatibleAccessoryQuiz = ({
  accessories,
  retailerTemp2,
}: TSingleProductProps) => {
  const {
    selectedLanguage,
    urlConfirguration,
    renderRetailer,
    translations,
    retailer,
  } = useContext(TranslationContext);
  const { showRetailerPricing = false }: any = retailer;
  // const { id, rid, isretailer }: any = urlConfirguration;

  // const rid = localStorage.getItem("rid");
  // const isretailer = localStorage.getItem("isretailer");

  //const [renderRetailer, setRenderRetailer] = useState(true);


  let temp = retailerTemp2?.retailerSearchUrl;
  for (let i = 0; i < retailerTemp2?.queries?.length; i++) {
    temp += retailerTemp2?.queries[i]?.key;
    temp += retailerTemp2?.queries[i]?.value;
  }
  let l1 = temp?.replace(`modelNumber`, accessories.modelNumber);
  let l2 = l1?.replace(`accessoryName`, accessories.accessoryName);
  let l3 = l2?.replace(`model`, accessories.model);

  // useEffect(() => {

  //   setRenderRetailer(isretailer == "true" && rid != "" && rid != undefined);
  // }, [rid, isretailer]);

  return (
    <div
      className="p-0 border-0 border-gray-300 bg-white"
      // style={{ minHeight: "748px" }}
    >
      <div className="" style={{height:"200px", width:"200px",margin:"0 auto", display: "flex",
          alignItems: "center"}}>
        <img
          className="w-full"
          alt="Product image"
          src={
            accessories?.acccessoryImages?.["0"]
              ? process.env.NEXT_APP_API_URL_FOR_IMAGE +
                accessories?.acccessoryImages?.["0"]
              : accessories?.storeMappedProduct?.[`0`]?.images?.[`0`]
              ? accessories?.storeMappedProduct?.[`0`]?.images?.[`0`]
              : "/assests/images/targus-logo.jpg"
          }
        />
      </div>
      <div className="text-center mt-7" style={{ minHeight: "200px" }}>
        <h6>{accessories?.modelNumber}</h6>
        <h3 className="mt-7 font-bold text-2xl mb-3 product-title-text">
          {handleTranslation("accessoryName", accessories, selectedLanguage,true)}
          <span
            style={
              accessories?.mappedPercentage > 50
                ? { color: "green" }
                : { color: "red" }
            }
          >
            {/* {`${accessories?.mappedPercentage}`?.slice(0, 5)}
            {"%"} */}
          </span>
        </h3>
        <p
          style={{ fontSize: "18px", lineHeight: "30px" }}
          className="product-desc-text"
        >
          {handleTranslation("description", accessories, selectedLanguage)};
        </p>
        {/* <p>{renderRetailer && showRetailerPricing ? "$" + accessories?.retailers?.[`0`]?.price : "N/A"}</p> */}
        {/* {accessories?.attributes?.map((attribute: any, index: number) => (
          <p key={index} className="mt-7 text-xl">
            <strong>{attribute?.attributeName}: </strong>
            {attribute?.value}
          </p>
        ))}
        <h5 className="mt-5 text-lg">
          <strong>Product Type: </strong>
          {accessories?.subcategory?.subcategoryName}
        </h5> */}
      </div>
      <div className="flex justify-center">
        <BuyFrom
          btnText={
            renderRetailer
              ? getTranslation(quizText.getMoreInfoText, translations)
              : getTranslation(quizText.buyNowText, translations)
          }
          renderRetailer={renderRetailer}
          accessories={accessories}
          retailerTemp2={retailerTemp2}
        />
      </div>
    </div>
  );
};

export default CompatibleAccessoryQuiz;
