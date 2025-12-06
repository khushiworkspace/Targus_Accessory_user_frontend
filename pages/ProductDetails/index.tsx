import { useRouter } from "next/router";
import React, { useContext, useEffect, useState } from "react";
import { getTranslation, handleTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import Link from "next/link";
import "./PDP.css";
import Accordion from "../../components/Accordion";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import { getSingleProductFromShopify } from "../../apis/shopify/productFromShopify";
import "../../app/globals.css";
import Accordion2 from "../../components/Accordion/Accordion2";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import ProductDetailsSkeleton from "../../components/PdpSkeleton";
import NoDataFound from "../../components/NoDataFound";
import { handleDecryptData } from "../../utils/dycryption";

const ProductDetails = () => {
  const router = useRouter();
  const { productId, redirectUrl, compatibleProductId, retailerPricing, compatibleProductName } =
    router.query;
  const {
    regionList,
    translations,
    selectedLanguage,
    retailer,
    contextLoader,
  } = useContext(TranslationContext);
  const { _id }: any = regionList;
  const {
    retailerName,
    isFeed,
    isElasticSearch,
    feedConfiguration,
    searchConfiguration,
  }: any = retailer;

  const [temp, setTemp] = useState<any>("");
  const [openAccordion, setOpenAccordion] = useState("features"); // State to track which accordion is open
  const [loading, setLoading] = useState(true);

  const toggleAccordion = (accordionTitle: any) => {
    setOpenAccordion((prevAccordion) =>
      prevAccordion === accordionTitle ? "" : accordionTitle
    );
  };

  // let l1 = temp?.replace(`modelNumber`, accessories.modelNumber);
  // let l2 = l1?.replace(`accessoryName`, accessories.accessoryName);
  // let l3 = l2?.replace(`model`, accessories.model);

  const goToGoogle = () => {
    // const urlToOpen = isElasticSearch ? searchConfiguration.searchUrl.replace(`targus123`,) ;
    // window.open(urlToOpen, "_blank");
    //window.location.href = regionUrl + "/" + temp;
  };

  useEffect(() => {
    const fn = async () => {
      setLoading(true);
      try {
        const res = await getSingleProductFromShopify(
          productId,
          _id,
          selectedLanguage
        );
        const decryptedResponse = handleDecryptData(res?.data?.data);

        if (res.data.status) {
          //setTemp(res?.data?.data);
          setTemp(decryptedResponse);
        }
      } catch (error) {
        console.log("error", error);
      } finally {
        setLoading(false);
      }
    };

    if (productId && _id) {
      fn();
    } else {
      setLoading(false);
    }
  }, [productId, _id, selectedLanguage]);

  const renderAccordion = (key: any, title: any, content: any) => {
    let formattedContent = content;
    if (Array.isArray(content)) {
      formattedContent = content.map((item, index) => {
        if (item.key && item.value) {
          return (
            <div key={index} className="inner-content">
              <li
                style={{
                  listStyle: "none",
                  fontSize: "17px",
                  marginBottom: "10px",
                }}
              >
                <strong> {item.key}</strong> : {item.value}
              </li>
            </div>
          );
        }
        return null; // Exclude lines with no key and value
      });
    } else {
      // If content is not an array, render it as raw HTML
      formattedContent = (
        <div
          className="inner-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }
    return (
      <Accordion2
        key={key}
        title={title}
        htmlContent={formattedContent}
        opened={openAccordion === key}
        toggleAccordions={() => toggleAccordion(key)}
        src="/assets/images/accordion-top.png"
      />
    );
  };

  return (
    <>
      {loading ? (
        <ProductDetailsSkeleton />
      ) : temp === "" ? (
        <div className="py-5">
          <NoDataFound />
        </div>
      ) : (
        <div className="w-full mt-15 product-details-page py-5">
          <div className="container">
            <div className="pb-10 pb-lg-10 detail-page-heading">
              <h2 className="capitalize">
                {getTranslation(quizText.compatibleProductTitle, translations)}
                {":"} {compatibleProductName}
              </h2>
            </div>
          </div>

          <div className="container">
            <div className="product-content-carousel">
              <div className="product-details-carousel">
                <Carousel>
                  {temp?.images?.map((image: any, index: any) => {
                    return (
                      <div className="carousel-img" key={index}>
                        <img src={image?.src} alt="new" />
                      </div>
                    );
                  })}
                </Carousel>
                {/* <p className="tip-text text-center">Required Tip:: 3P - Included</p> */}
              </div>
              <div className="product-details-content">
                <h3 className="mb-3">{temp?.translation?.title}</h3>
                <div className="model-shopnow">
                  <div className="d-flex flex-direction-column">
                    <p>
                      {getTranslation(quizText.modelNumberText, translations)} :{" "}
                      <span>{temp?.variants?.[`0`]?.sku}</span>
                    </p>
                    <p>
                      Price :{"$ "}
                      <span>{retailerPricing && retailerPricing}</span>
                    </p>
                  </div>

                  <Link
                    className="primary-bg-btn"
                    href={typeof redirectUrl === "string" ? redirectUrl : ""}
                    target="_blank"
                  >
                    {getTranslation(quizText.buyNowText, translations)}{" "}
                    {retailerName}
                  </Link>
                </div>

                <div className="accordion-section">
                  {temp?.metafields
                    ?.filter((item: any, index: any, self: any) => {
                      // Use a Set to keep track of unique keys
                      const key = item.key || "";
                      if (
                        self.findIndex((el: any) => el.key === key) === index
                      ) {
                        return true;
                      } else {
                        return false;
                      }
                    })
                    .map((item: any) => {
                      if (item.key === "features") {
                        return renderAccordion(
                          item.key,
                          getTranslation(quizText.keyFeaturePdp, translations),
                          item?.translation?.value
                        );
                      } else if (item.key === "long_description") {
                        return renderAccordion(
                          item.key,
                          getTranslation(quizText.descriptionPdp, translations),
                          item?.translation?.value
                        );
                      } else if (item.key === "prod_specs") {
                        return renderAccordion(
                          item.key,
                          getTranslation(
                            quizText.specificationPdp,
                            translations
                          ),
                          item?.translation?.value
                            .split("\n")
                            .map((line: any) => line.split("\t"))
                            .map(([key, value]: any) => ({ key, value }))
                        );
                      } else {
                        return null;
                      }
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
