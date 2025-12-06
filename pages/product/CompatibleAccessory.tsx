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
  productId?: string;
  productName?:string;
};

const CompatibleAccessory = ({
  accessories,
  retailerTemp2,
  productId,
  productName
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

  function generateContactUsUrlForFreeTip(
    product: string | undefined,
    accessory: string,
    tip: string
  ) {
    const message = `Please send free power tip  ${tip}* - for ${accessory} for my  ${product} and send consignment tracking information to my email address`;

    const contactUsUrl = `${process.env.NEXT_APP_URL}/ContactUs?message=${message}`; // Correct environment variable usage
    return contactUsUrl;
  }

  const capitalizeWords = (str:any) =>
  str
    .toLowerCase()
    .split(' ')
    .map((word:any) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const fetchPrivacyScreenType: any = () => {
    const keywords: Record<string, string> = {
      "edge to edge": "Flat Bezel, Flat Screen", 
      "widescreen": "Raised Bezel"
    };

    const accessoryName = accessories?.accessoryName?.toLowerCase();
    if (!accessoryName) return [];

    const matchedValues = Object.entries(keywords)
      .filter(([key]) => accessoryName.includes(key.toLowerCase()))
      .map(([_, value]) => capitalizeWords(value));

    return matchedValues;
  };

  let fetchPrivacyScreenTypeResult:any = [];
  if(accessories?.compatibilityNotes && accessories?.compatibilityNotes.length > 0) {
    fetchPrivacyScreenTypeResult = accessories?.compatibilityNotes?.map((note: any) => {
      return note.name;
    });
  }else{
    fetchPrivacyScreenTypeResult = fetchPrivacyScreenType();
  }

  // useEffect(() => {

  //   setRenderRetailer(isretailer == "true" && rid != "" && rid != undefined);
  // }, [rid, isretailer]);

  return (
    <div
      className=" py-2 border-0 border-gray-300 bg-white"
      style={{ paddingInline: "0px" }}
    >
      <div
        className=""
        style={{
          height: "200px",
          width: "200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          
        }}
      >
        <img
          className="w-full"
          alt="Product image"
          src={   
            accessories?.brand === "Hyper" && accessories?.hyperImageUrl && accessories?.hyperImageUrl.length > 0
            ? accessories.hyperImageUrl[0] 
            : accessories?.acccessoryImages?.["0"]
              ? process.env.NEXT_APP_API_URL_FOR_IMAGE +
                accessories?.acccessoryImages?.["0"]
              : accessories?.storeMappedProduct?.[`0`]?.images?.[`0`]
              ? accessories?.storeMappedProduct?.[`0`]?.images?.[`0`]
              : "/assests/images/targus-logo.jpg"
          }
        />
      </div>
      <div className="text-center mt-7" style={{ minHeight: "160px" }}>
        <h6>
          {accessories?.modelNumber}{" "}
          <span style={accessories?.fitType ? { color: "green" } : {}}>
            {/* {`${accessories?.mappedPercentage}`?.slice(0, 5)}
            {"%"} */}
            {accessories?.fitType ? ` (${accessories?.fitType}) ` : ""}
          </span>{" "}
        </h6>
        {accessories?.showTip && (
          <span className="font-bold" style={{ fontSize: "13px" }}>
            Required Tip :{" "}
            <span
              style={{
                color:
                  accessories?.powerTip === "Power Delivery Not Supported"
                    ? "magenta"
                    : accessories?.powerTip?.includes("Not")
                    ? "red"
                    : "green",
              }}
            >
              {accessories?.powerTip}{" "}
              {accessories?.powerTip?.includes("Not") ? (
                <span style={{ color: "blue" }}>
                  <Link
                    href={generateContactUsUrlForFreeTip(
                      productId,
                      accessories.modelNumber,
                      accessories.powerTip
                    )}
                  >
                    Get Free Tip
                  </Link>
                </span>
              ) : null}
            </span>
          </span>
        )}
        <p
          style={{
            display : "webkit-box",
            overflow: "hidden",
            WebkitBoxOrient: "vertical",
            textOverflow: "ellipsis",
            WebkitLineClamp: 3,
            
            // whiteSpace: "nowrap", // Ensures no wrapping
            // display: "block", // Required for block-level truncation
            lineHeight: "1.5em", 
            fontSize : "16px",
            fontWeight : "600",
            paddingInline: "8px",
            // backgroundColor: "red"
          
          }}
          className="mt-7 mb-3 product-title-text"
        >
          {handleTranslation(
            "accessoryName",
            accessories,
            selectedLanguage,
            true
          )}
        </p>
        {accessories?.isPhysicalDimensions && (
          <p style={{fontSize : "16px",fontWeight : "500",}}>Physical Dimensions: <b>{accessories?.physicalDimensions}</b></p>
        )}
        {fetchPrivacyScreenTypeResult.length > 0 && (
          <div className='mb-3'>Compatibility Notes: <b>{fetchPrivacyScreenTypeResult.join(', ')}</b>
          </div>
          
        )}

        {/* <p
          style={{ fontSize: "18px",
            
            
            lineHeight: "30px",
            whiteSpace: "nowrap"
           }}
          className="product-desc-text"
        >
          {handleTranslation("description", accessories, selectedLanguage)};
        </p> */}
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
              ? getTranslation(quizText?.getMoreInfoText, translations)
              : getTranslation(quizText?.getMoreInfoText, translations)
          }
          compatibleProductId={productId}
          renderRetailer={renderRetailer}
          accessories={accessories}
          retailerTemp2={retailerTemp2}
          compatibleProductName={productName}
        />
      </div>
    </div>
  );
};

export default CompatibleAccessory;
