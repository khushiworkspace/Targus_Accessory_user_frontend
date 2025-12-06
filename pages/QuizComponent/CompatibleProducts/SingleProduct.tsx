import React, { useContext } from "react";
import Image from "next/image";
import { TranslationContext } from "../../../components/TranslationProvider/TranslationProvider";
import { getTranslation, handleTranslation } from "../../../utils";
import Link from "next/link";
import { quizText } from "../../../TotalStrings";
import { useRouter } from "next/router";
import { useParentOrigin } from "../../../utils/useParentUrl";

type TSingleProductProps = {
  product: any;
};

const SingleProduct = ({ product }: TSingleProductProps) => {
  const { selectedLanguage, regionList, translations }: any =
    useContext(TranslationContext);

  const router = useRouter();

  //const regionUrl: any = regionList?.regionUrl;
  const regionUrlFromAdmin: any = regionList?.regionUrl;
  const parentOrigin = useParentOrigin();
  const regionUrl: any = parentOrigin || regionUrlFromAdmin;

  const temp = product?.storeMappedProduct?.[`0`]?.handle;

  const goToRegionalSite = () => {
    const urlToOpen =
      regionUrl +
      "/products/" +
      temp +
      `?redirecturl=${regionUrl}/pages/accessory-finder?iframeprops=${router?.asPath}`;
    window.open(urlToOpen, "_blank");
    //window.location.href = regionUrl + "/" + temp;
  };


  return (
    <div
      className="p-5  bg-white"
      // style={{ minHeight: "748px" }}
    >
      <div
        className=""
        style={{
          height: "200px",
          width: "200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          position: "relative"
        }}
      >
        <Image
          className="w-full object-contain"
          alt="Product image"
          src={
            product?.acccessoryImages?.["0"]
              ? process.env.NEXT_APP_API_URL_FOR_IMAGE +
                product?.acccessoryImages?.["0"]
              : product?.storeMappedProduct?.[`0`]?.images?.[`0`]
              ? product?.storeMappedProduct?.[`0`]?.images?.[`0`]
              : "/assests/images/targus-logo.jpg"
          }
         fill
        />
      </div>

      <div className="text-center mt-7" style={{ minHeight: "180px" }}>
      <h6 className="font-bold">
          {product?.modelNumber}{" "}
          </h6>
        {product?.accessoryName !== "No data in sheet" && (
          <h3 className="mt-7 font-bold text-2xl mb-3 product-title-text">
            {handleTranslation("accessoryName", product, selectedLanguage,true)}
          </h3>
        )}
       
        <p style={{ fontSize: "20px" }} className="product-desc-text">
          {handleTranslation("description", product, selectedLanguage)}
        </p>

        {/* {product?.attributes?.map((attribute: any, index: number) => (
          <p key={index} className="mt-7 text-xl">
            <strong>{attribute?.attributeName}: </strong>
            {attribute?.value}
          </p>
        ))}
        <h5 className="mt-5 text-lg">
          <strong>Product Type: </strong>
          {product?.subcategory?.subcategoryName}
        </h5> */}
      </div>
      <div className="flex justify-center">
        <button className="primary-btn mt-10" onClick={goToRegionalSite}>
          {getTranslation(quizText.getMoreInfoText, translations)}
        </button>
      </div>
    </div>
  );
};

export default SingleProduct;
