import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import "../../app/globals.css";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { handleAboutUsTranslation, handleTranslation } from "../../utils";
import { toast } from "react-toastify";
import NoDataFound from "../../components/NoDataFound";
import { getRegion } from "../../apis/region/region";
import { handleDecryptData } from "../../utils/dycryption";

const BASE_URL = process.env.NEXT_APP_API_URL;
const REGION_GET_URL = BASE_URL + "/regions";

export async function getStaticPaths() {
  try {
    const response = await fetch(`${REGION_GET_URL}`);
    const regions = await response.json();
    const paths = regions?.data?.data?.map((region: any) => ({
      params: { id: region.id.toString() },
    }));

    return {
      paths: paths || [], // Ensure paths is an array, even if it's empty
      fallback: "blocking", // or 'blocking' or true
    };
  } catch (error) {
    return {
      paths: [],
      fallback: "blocking",
    };
  }
}

export async function getStaticProps({ params }: any) {
  const BASE_URL = process.env.NEXT_APP_API_URL;
  try {
    const res = await fetch(
      `${BASE_URL}/product/seed/getPagesFromShopify/${params?.id}`
    );
    const resJson = await res.json();

    return {
      props: {
        data: resJson?.data?.[0] || null,
      },
      // revalidate: 10, // Regenerate the page every 60 seconds
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return {
      props: {
        data: {},
      },
    };
  }
}

const AboutUs = ({ data }: any) => {
  const { selectedLanguage, regionList } = useContext(TranslationContext);

  const noDataFoundStyle = {
    display: "flex",
    flexDirection: "column" as const, // Specify the type here
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
  };

  return (
    <React.Fragment>
      <style>
        {`#s-fcd0c260-d793-4b80-803b-0eba3201f324 h1 span{font-weight:900;}
        #s-fcd0c260-d793-4b80-803b-0eba3201f324 h1{margin-bottom:20px}
          .shg-theme-text-content strong span{color: #ea7125; font-size: 20px}
          #s-f65f7637-aa69-4906-8d3c-5945abdb45d3 span{font-size:18px; color:#3a3a3a;line-height:30px}
          #s-d3cbc52e-2dfe-4d13-9822-d016f338bf33 .NormalTextRun{color:#fff}
          #s-8cce50d1-1eca-47e0-b273-f793dc5ef3c0{position:relative;top:20px}
          #s-8cce50d1-1eca-47e0-b273-f793dc5ef3c0 .NormalTextRun{font-weight:400;font-size:30px;}
          #s-f21b154a-a5bb-4cb3-9628-975a380464e1{margin-top:10px!important;}
          #s-520b0ad6-8df8-4e76-a730-adffc6aef2a3 p span{color:#fff}
          #s-e5083d29-58a2-4cab-9ed6-d8ca59d208f3 .shogun-heading-component h2{margin-bottom:20px}
          #s-14d45bab-08a2-4d80-8678-a75b10b404a8 span{color:#fff}
          #s-095d08fd-63dc-47b7-9d70-2b78f2048d5b .shogun-heading-component h2{position:relative;top:-40px}
          #s-22884130-8a26-4f23-8db4-3f68a18ba616 span {color: white;position: relative;}
          #s-4f53565a-77a0-4f54-9988-0b17e6e7bd13 .shogun-heading-component h2{margin-bottom:20px;}
          #s-70a0f1f9-0c82-4ebe-bef1-de64087c3b1c{margin-bottom:30px}
          #s-d3cbc52e-2dfe-4d13-9822-d016f338bf33 p{color:white;}
        `}
      </style>
      {data && Object.keys(data).length > 0 ? (
        <div style={{ overflowX: "hidden" }}>
          <div
            dangerouslySetInnerHTML={{
              __html: handleAboutUsTranslation(
                data?.body_html,
                data,
                selectedLanguage
              ),
            }}
          />
        </div>
      ) : (
        <div className="container">
          <div style={noDataFoundStyle}>
            <NoDataFound height={350} width={350} />
          </div>
        </div>
      )}
    </React.Fragment>
  );
};
export default AboutUs;
