
import React, { useContext } from "react";
import Link from "next/link";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";
import { useRouter } from "next/router";
import { useParentOrigin } from "../../utils/useParentUrl";

type TBuyFromProps = {
  accessories: any;
  retailerTemp2: any;
  btnText: string;
  renderRetailer: boolean;
  compatibleProductId?: string;
  compatibleProductName?:string;
};

const BuyFrom = ({
  accessories,
  retailerTemp2,
  btnText,
  renderRetailer,
  compatibleProductId,
  compatibleProductName
}: TBuyFromProps) => {
  const {
    urlConfirguration,
    regionList,
    retailer,
  }: { urlConfirguration: any; regionList: any; retailer: any } =
    useContext(TranslationContext);

  const { _id: regionId }: any = regionList;
  const { _id: rid, showRetailerPricing }: any = retailer;

  const router = useRouter();

  const productDetailsUrl = `/ProductDetails`;
  
  const productId = accessories?.storeMappedProduct?.[`0`]?.id.replace(
    "gid://shopify/Product/",
    ""
  );

  const gafid = accessories?._id;
  
  const temp = accessories?.storeMappedProduct?.[`0`]?.handle;

  const regionUrlFromAdmin: any = regionList?.regionUrl;
  const parentOrigin = useParentOrigin();
  const regionUrl: any = parentOrigin || regionUrlFromAdmin;
   
  
  // Check if hyperProductUrl exists 
  const hyperProductUrl = accessories?.hyperProductUrl || "";
  const isBrandHyper = accessories?.brand === "Hyper";
  const hasHyperProductUrl = hyperProductUrl !== "";
  
  // Only use hyperProductUrl if both conditions are met
  const shouldUseHyperUrl = isBrandHyper && hasHyperProductUrl;

  // Function to ensure URL has proper format
  const formatUrl = (url: string) => {
    if (!url) return "";
    // Check if the URL already starts with http:// or https://
    if (url.startsWith("http://www.") || url.startsWith("https://www.") || url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    // Otherwise add https://
    return "https://www." + url;
  };

  const goToRegionalSite = () => {
    // If hyperProductUrl exists AND brand is Hyper, redirect to it
    if (shouldUseHyperUrl) {
      // console.log("Redirecting to hyperProductUrl:", hyperProductUrl);
      window.open(formatUrl(hyperProductUrl), "_blank");
    } else {
      // Original regional site redirect
      const urlToOpen =
        regionUrl +
        "/products/" +
        temp +
        `?redirecturl=${regionUrl}/pages/accessory-finder?iframeprops=${router?.asPath}`;
 
      window.open(urlToOpen, "_blank");
    }
  };

  const getRedirectUrl = (accessory: any) => {
    // Only use hyperProductUrl if brand is Hyper and URL exists
    const accessoryIsBrandHyper = accessory?.brand === "Hyper";

    if (accessoryIsBrandHyper && accessory?.hyperProductUrl && accessory.hyperProductUrl !== "") {
    
      return formatUrl(accessory.hyperProductUrl);
    }

    const isSearchUrl = retailer?.isElasticSearch;
    
    if (isSearchUrl) {
      const searchUrl = retailer?.searchConfiguration?.searchUrl;
      const searchBy = retailer?.searchConfiguration?.searchBy;
      const urlToOpen = searchUrl+ accessory?.[`${searchBy}`];
      return urlToOpen;
    } else {
      return accessory?.retailers?.[`0`]?.link;
    }
  };

  const getRetailerPriceForAccessory = (accessory: any) => {
    return accessory?.retailers?.[`0`]?.price;
  };

  return (
    <div>
      {/* <button
        className="primary-btn mt-10"
        onClick={() => {
          renderRetailer
            ? router.push({ pathname: productDetailsUrl, query: productId })
            : goToGoogle();
        }}
        // href={{
        // pathname: renderRetailer
        //   ? productDetailsUrl
        //   : regionUrl + "/" + productId,
        // query: renderRetailer ? { productId, rid } : {},
        // }}

        // passHref
      >
        {btnText} {retailerTemp2?.retailerName}
      </button> */}
      {renderRetailer ? (
        shouldUseHyperUrl ? (
          // If brand is Hyper AND hyperProductUrl exists, use a direct anchor tag
          <a 
            className="primary-btn mt-10" 
            href={formatUrl(hyperProductUrl)} 
            target="_blank"
            rel="noopener noreferrer"
          >
            {btnText}
          </a>
        ) : (
          // Use Next.js Link for regular navigation
          <Link
            className="primary-btn mt-10"
            href={{
              pathname: productDetailsUrl,
              query: {
                productId: productId,
                compatibleProductId: compatibleProductId,
                compatibleProductName: compatibleProductName,
                redirectUrl: getRedirectUrl(accessories),
                regionId: regionId,
                ...(renderRetailer ? { isretailer: renderRetailer } : null),
                ...(renderRetailer ? { rid: rid } : null),
                ...(renderRetailer
                  ? {
                      retailerPricing: showRetailerPricing
                        ? getRetailerPriceForAccessory(accessories)
                        : "N/A",
                    }
                  : null),
              },
            }}
            passHref
          >
            {btnText}
          </Link>
        )
      ) : (
        // Non-retailer case
        shouldUseHyperUrl ? (
          // If brand is Hyper AND hyperProductUrl exists, use a direct button with properly formatted URL
          <button 
            className="primary-btn" 
            onClick={() => window.open(formatUrl(hyperProductUrl), "_blank")}
          >
            {btnText} {retailerTemp2?.retailerName}
          </button>
        ) : (
          // Use original behavior
          <button className="primary-btn" onClick={goToRegionalSite}>
            {btnText} {retailerTemp2?.retailerName}
          </button>
        )
      )}
    </div>
  );
};

export default BuyFrom;