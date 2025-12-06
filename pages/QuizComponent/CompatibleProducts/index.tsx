import React, { useCallback, useEffect, useRef, useState } from "react";
import { getMappedAccessory } from "../../../apis/quiz/quiz";
import { useFormikContext } from "formik";
import { toast } from "react-toastify";
import StepperAccessoryFilters from "../StepperAccessoryFilters";
import StepperSkeleton from "../../../components/StepperSkeleton";
import { quizText } from "../../../TotalStrings";
import "../CustomStepper.css";
import "../../../app/globals.css";
import { TranslationContext } from "../../../components/TranslationProvider/TranslationProvider";
import { useContext } from "react";
import Image from "next/image";
import "./CompatibleProducts.css";
import SingleProduct from "./SingleProduct";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getTranslation } from "../../../utils";
import FilterSkeleton from "../../../components/FilterSkeleton";
import NoDataFound from "../../../components/NoDataFound";
import { handleDecryptData } from "../../../utils/dycryption";

const CompatibleProducts = () => {
  const { translations, regionList } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;

  const [currentFilterValues, setCurrentFilterValues] = useState<any>([]);
  const [productData, setProductData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [sliderReady, setSliderReady] = useState(false);
  const sliderRef = useRef<Slider | null>(null);
  const [currentScrollCount, setCurrentScrollCount] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [myPage, setMyPage] = useState(1);

  const formik = useFormikContext(); // Access the Formik context
  const [formikValues, setFormikValues] = useState<any>(formik?.values);

  const [itemsToShow, setItemsToShow] = useState(
    Math.min(3, productData?.length)
  );

  useEffect(() => {
    setItemsToShow(Math.min(3, productData?.length));
  }, [productData]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 540) {
        setItemsToShow(Math.min(1, productData?.length));
      } else if (window.innerWidth <= 991) {
        setItemsToShow(Math.min(2, productData?.length));
      } else if (window.innerWidth <= 1200) {
        setItemsToShow(Math.min(3, productData?.length));
      } else {
        setItemsToShow(Math.min(3, productData?.length));
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [productData]);

  useEffect(() => {
    if (productData?.length > 0) {
      setSliderReady(true); // Set the slider readiness flag to true when product data is available
      setTotalPage(Math.ceil(productData.length / itemsToShow));
    }
  }, [productData, itemsToShow]);

  let payload = {};
  const fn = useCallback(
    async (payload: any, shouldUpdateData: boolean = true) => {
      setLoading(true);
      try {
        const res = await getMappedAccessory(payload);
        const decryptedObject = handleDecryptData(res?.data?.data);
        if (shouldUpdateData) {
          if (res.data.status) {
            setProductData(decryptedObject?.["0"]?.accessories);
            setFilterData(decryptedObject?.["0"]?.dynamicFilters);
          } else {
            setProductData([]);
          }
        } else {
          if (res.data.status) {
            setProductData(decryptedObject?.["0"]?.accessories);
          } else {
            setProductData([]);
          }
        }
      } catch (error) {
        toast.error("Network Error");
      } finally {
        setLoading(false);
      }
    },
    [setProductData, setFilterData, productData]
  );
  
  useEffect(() => {
    // Dynamically generate attributeArray based on form values
    const attributeArray = Object.keys(formikValues)
      .filter((key) => key !== "accessoryType") // Exclude accessoryType
      .map((key) => ({
        attributes: {
          $elemMatch: {
            attributeName: key,
            value: {
              $regex: formikValues[key],
            },
          },
        },
      }));

    const attributeArraySort = Object.keys(formikValues)
      .filter((key) => key !== "accessoryType") // Exclude accessoryType
      .map((key) => ({
        attributeName: key,
        value: formikValues[key],
      }));

    payload = {
      subcategoryName: formikValues.accessoryType,
      attributeArray,
      attributeArraySort,
      regionId: regionId,
      page: myPage,
      pageSize: 5,
    };

    fn(payload);
  }, [formik?.values, formikValues, myPage]);

  useEffect(() => {
    // Initialize filter values based on filterData
    const uniqueAttributeNames = Array.from(
      new Set(filterData?.map((filter: any) => filter.attributeName))
    );

    const newFilterValues = uniqueAttributeNames.map(
      (attributeName: string) => {
        const filteredValues = filterData
          .filter((filter: any) => filter.attributeName === attributeName)
          .map((filter: any) => ({
            value: filter.value,
            isSelected: false,
            count: filter.count, // Use the number value from the API
            translations: filter.translations,
          }));

        return {
          attributeName,
          attributeValues: filteredValues,
        };
      }
    );

    setCurrentFilterValues(newFilterValues);

    // Loop through each key in formik.values
    Object.keys(formikValues).forEach((key) => {
      const attributeName = key.toLowerCase();
      const attributeValue = formikValues[key];

      // Find the attribute with attributeName in filterValues
      const attribute = newFilterValues?.find(
        (attribute: any) =>
          attribute.attributeName.toLowerCase() === attributeName
      );

      if (typeof attributeValue === "string" && attribute !== undefined) {
        // Set all other attribute values' isSelected property to false
        attribute.attributeValues.forEach((val: any) => {
          val.isSelected = false;
        });

        const existingValueIndex = attribute.attributeValues?.findIndex(
          (val: any) => val.value === attributeValue
        );

        if (existingValueIndex !== -1) {
          // If the value is present, update isSelected to true
          attribute.attributeValues[existingValueIndex].isSelected = true;
        } else {
          // If the value is not present, push a new value into the array
          attribute.attributeValues.push({
            value: attributeValue,
            isSelected: true,
            count: 0,
            translations: [],
          });
        }
      }
    });
  }, [filterData]);

  const handleChange = (
    filterDataIndex: number,
    attributeValuesIndex: number
  ) => {
    // Create a copy of currentFilterValues
    const updatedFilterValues = [...currentFilterValues];

    // Toggle the isSelected property
    const selectedValue =
      updatedFilterValues[filterDataIndex].attributeValues[
        attributeValuesIndex
      ];
    selectedValue.isSelected = !selectedValue.isSelected;

    //Filter the updatedValue array to include only selected attribute values
    const selectedAttributeValues = updatedFilterValues.flatMap((attribute) =>
      attribute.attributeValues
        .filter((value: any) => value.isSelected)
        .map((value: any) => ({
          attributeName: attribute.attributeName,
          value: value.value,
        }))
    );

    // Create the attributeArray by mapping selected attribute values
    const attributeArray = selectedAttributeValues.map((value) => ({
      attributes: {
        $elemMatch: {
          attributeName: value.attributeName,
          value: {
            $regex: value.value,
          },
        },
      },
    }));

    const attributeArraySort = selectedAttributeValues.map((value) => ({
      attributeName: value?.attributeName,
      value: value?.value,
    }));

    // Create the payload object
    payload = {
      subcategoryName: formikValues.accessoryType,
      attributeArray,
      attributeArraySort,
      regionId: regionId,
      page: myPage,
      pageSize : 5,
      
    };

    fn(payload, false);

    // Update the state to trigger re-render
    setCurrentFilterValues(updatedFilterValues);
  };

  const handleShowHideFilters = () => {
    setShowFilters(!showFilters);
  };

  const clearFilters = () => {
    const clearedFilterValues = [...currentFilterValues];

    // Loop through each filter and reset isSelected to false
    clearedFilterValues.forEach((filter) => {
      filter.attributeValues.forEach((value: any) => {
        value.isSelected = false;
      });
    });

    setCurrentFilterValues(clearedFilterValues);
  };

  const goToPrev = (sliderRef: any) => {
    if (currentScrollCount > 1) {
      setCurrentScrollCount((prevCount) => prevCount - 1);
    } else if (currentScrollCount === 1) {
      if (myPage === 1) {
        return;
      } else {
        setMyPage((prevpage) => prevpage - 1);
        return;
      }
    }
    sliderRef.current?.slickPrev();
  };

  const goToNext = (sliderRef: any) => {
    // const itemsLeft = productData.length - (itemsToShow * currentScrollCount);

    if (currentScrollCount < totalPage) {
      setCurrentScrollCount((prevCount) => prevCount + 1);
    } else if (currentScrollCount === totalPage) {
      setMyPage((prevpage) => prevpage + 1);
      setCurrentScrollCount(1);
      sliderRef.current?.slickGoTo(0);
      return;
    }
    sliderRef.current?.slickNext();
  };


const isNextDisabled = productData.length <= itemsToShow * currentScrollCount;
const isPreDisabled = currentScrollCount === 1;
console.log("productData Testing", productData)
  return (
    <div className="w-full mt-15 compatible-product-section">
      {/* <div className="pb-10 pb-lg-10">
        <h2
          className="font-bold text-dark flex justify-center text-center mt-5"
          style={{ fontSize: "27px" }}
        >
          {getTranslation(quizText.compatibleProductTitle)}
        </h2>
      </div> */}

      <div className="">
        <div className="mb-10 show-hide-clearbtn">
          <div
            className={`filter-style hide-show-btn ${
              showFilters ? "selectedFilter" : ""
            }`}
            onClick={handleShowHideFilters}
          >
            {getTranslation(quizText.hideAndShowFilters, translations)}
            <span className="hide-show-icon">
              {showFilters ? (
                <Image
                  className="ms-3 object-cover"
                  alt="icon"
                  src={"/assets/images/top-white-icon.png"}
                  width={20}
                  height={20}
                />
              ) : (
                <Image
                  className="ms-3 object-cover"
                  alt="icon"
                  src={"/assets/images/bottom-blue-icon.png"}
                  width={20}
                  height={20}
                />
              )}
            </span>
          </div>
          <div className="filter-style clear-filter" onClick={clearFilters}>
            {getTranslation(quizText.clearFilters, translations)}
          </div>
        </div>
        {/* {showFilters && (
          <div className="mb-10">
            <StepperAccessoryFilters
              handleChange={handleChange}
              filterValues={currentFilterValues}
            />
          </div>
        )} */}
        <div className="mb-10 flex justify-center flex-wrap">
          {loading ? (
            <FilterSkeleton numberOfInput={3} />
          ) : (
            showFilters && (
              <StepperAccessoryFilters
                handleChange={handleChange}
                filterValues={currentFilterValues}
              />
            )
          )}
        </div>

        <div className="">
          <div className="flex justify-start flex-wrap compatible-product-carousel">
            {loading ? (
              <StepperSkeleton numberOfInput={3} />
            ) : (
              sliderReady && (
                <div className="container">
                  <div className="inner-container">
                    <div>
                      {/* <Slider
                        dots={false}
                        ref={sliderRef}
                        // infinite={false}
                        infinite={productData.length > itemsToShow}
                        speed={500}
                        slidesToShow={itemsToShow}
                        slidesToScroll={3}
                      >
                        {productData?.map((product: any, index: number) => (
                          <div
                            key={index}
                            className="product-container"
                            style={{ width: "31.33%" }}
                          >
                            <SingleProduct product={product} />
                          </div>
                        ))}
                      </Slider> */}

                      {productData && productData?.length === 0 
                        ?  <NoDataFound /> 
                         :  
                         <Slider
                        dots={false}
                        ref={sliderRef}
                        // infinite={false}
                        infinite={productData.length > itemsToShow}
                        speed={500}
                        slidesToShow={itemsToShow}
                        slidesToScroll={3}
                      >
                        {productData?.map((product: any, index: number) => (
                          <div
                            key={index}
                            className="product-container"
                            style={{ width: "31.33%" }}
                          >
                            <SingleProduct product={product} />
                          </div>
                        ))}
                      </Slider>
                      }
                      {productData?.length > 3 && (
                        <div className="prev-next-btn">
                          <button
                            // className="slick-prev"
                            className={`slick-prev ${isPreDisabled ? 'opacity-10 cursor-not-allowed' : ''}`}
                            onClick={() => goToPrev(sliderRef)}
                            disabled={isPreDisabled}
                            
                          >
                            
                          </button>
                          
                          <button
                            // className={`slick-next ${isNextDisabled ? 'hidden' : ''}`}
                            className={`slick-next ${isNextDisabled ? 'opacity-10 cursor-not-allowed' : ''}`}
                            onClick={() => goToNext(sliderRef)}
                            disabled={isNextDisabled}
                          >
                            
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
        {/* {productData && productData?.length === 0 && (
          <div className="container">
            <NoDataFound />
           
          </div>
         
        )} */}
      </div>
    </div>
  );
};

export default CompatibleProducts;
