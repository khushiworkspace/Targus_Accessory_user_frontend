import React, { useContext } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import Link from "next/link";
import { handleTranslation } from "../../utils";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";

type TSubcategoryProps = {
  subCategory: any;
  currentlanguage: string;
};

const SubcategoryCard = ({
  subCategory,
  currentlanguage,
}: TSubcategoryProps) => {
  const router = useRouter();
  const { regionList } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;
  const {query} = router;

  const tempRegion = query.regionId; 

  // const handleSubcategory = () => {
  //   // Assuming you have a page named "ProductDetails" where you want to navigate
  //   router.push(
  //     `/accessories/${subCategory?.subcategoryName}/?regionId=${regionId}`
  //   ); // Replace with the appropriate URL
  // };

  const urlToOpen = `/accessories/${subCategory?.subcategoryName}/?regionId=${tempRegion ? tempRegion : regionId}`;

  return (
    <>
      <Link href={urlToOpen} passHref>
        <label
          className=" bg-white flex flex-col items-center subcategory-card-img"
          style={{
            cursor: "pointer",
            transition: "all .3s ease",
          }}
        >
          <div className="cursor-pointer">
            <span
              className="flex-col w-full"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <span
               
                style={{
                  height: "120px",
                  width: "150px",
                  margin: "0 auto",
                  display: "inline-block",
                }}
              >
                <Image
                  src={
                    subCategory?.subcategoryImageURL ? 
                    process.env.NEXT_APP_API_URL_FOR_IMAGE +
                    subCategory?.subcategoryImageURL : "/assests/images/targus-logo.jpg"
                  }
                  width={500}  // Required attribute, can be any value
                  height={500} // Required attribute, can be any value
                  alt={subCategory?.subcategoryName}
                  style={{height:"100%", width:"100%", objectFit:"contain"}}
                />
              </span>
              <span className="text-dark font-bold mt-5 text-center" style={{minHeight:"55px"}}>
                {handleTranslation(
                  "subcategoryName",
                  subCategory,
                  currentlanguage
                )}
              </span>
            </span>
          </div>
        </label>
      </Link>
    </>
  );
};

export default SubcategoryCard;
