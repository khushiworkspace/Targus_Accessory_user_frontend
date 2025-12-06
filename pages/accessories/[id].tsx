import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/router";
import { getMappedAccessory } from "../../apis/quiz/quiz";
import { toast } from "react-toastify";
import { quizText } from "../../TotalStrings";
import StepperAccessoryFilters from "../QuizComponent/StepperAccessoryFilters";
import StepperSkeleton from "../../components/StepperSkeleton";
import Image from "next/image";
import "../../app/globals.css";
import { getTranslation, handleTranslation } from "../../utils";
import {
  TranslationContext,
  TranslationProvider,
} from "../../components/TranslationProvider/TranslationProvider";
import SingleProduct from "../QuizComponent/CompatibleProducts/SingleProduct";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./accessories.css";
import "../QuizComponent/CustomStepper.css";
import NoDataFound from "../../components/NoDataFound";
import FilterSkeleton from "../../components/FilterSkeleton";
import { handleDecryptData } from "../../utils/dycryption";
import BackToHomePage from "../../components/BackToHome";

const AccessoriesPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const { selectedLanguage } = useContext(TranslationContext);

  const [currentFilterValues, setCurrentFilterValues] = useState<any>([]);
  const [productData, setProductData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentSubcategory, setCurrentSubcategory] = useState<any>({});
  const [sliderReady, setSliderReady] = useState(false);
  const sliderRef = useRef<Slider | null>(null);
  const [currentScrollCount, setCurrentScrollCount] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [myPage, setMyPage] = useState(1);
  const [initLoad, setInitLoad] = useState(true);
  const [previous, setPrevious] = useState(false);
  const [next, setNext] = useState(true);
  
  // Add this state to maintain current filters across page changes
  const [currentPayload, setCurrentPayload] = useState({
    subcategoryName: '',
    attributeArray: [],
    attributeArraySort: [],
    regionId: '',
    page: 1,
    pageSize: 20,
  });

  const { translations, regionList } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;
  const [currentSlide, setCurrentSlide] = useState(0);

  // Update fn function to maintain payload state
  const fn = useCallback(
    async (payload: any, shouldUpdateData: boolean = true) => {
      setLoading(true);
      try {
        const res = await getMappedAccessory(payload);
        const decryptedObject = handleDecryptData(res?.data?.data);
        if (res.data.status && decryptedObject?.["0"]) {
          const responseData = decryptedObject["0"];
          
          if (shouldUpdateData) {
            // Update both data and filters (for initial load or filter changes)
            setProductData(responseData.accessories || []);
            setFilterData(responseData.dynamicFilters || []);
            setCurrentSubcategory(responseData.subcategory || {});
            setPrevious(responseData.isPrevious || false);
            setNext(responseData.isNext || false);
          } else {
            // Update only product data and pagination flags (for page navigation)
            setProductData(responseData.accessories || []);
            setPrevious(responseData.isPrevious || false);
            setNext(responseData.isNext || false);
          }
          
          // Always update currentPayload after successful API call
          setCurrentPayload(payload);
          
        } else {
          setProductData([]);
          setPrevious(false);
          setNext(false);
        }
      } catch (error) {
        toast.error("Network Error");
        setProductData([]);
        setPrevious(false);
        setNext(false);
      } finally {
        setLoading(false);
        setInitLoad(false);
      }
    },
    []
  );

  // FIXED: Updated useEffect for page changes
  useEffect(() => {
    if (id && regionId) {
      // Check if we have active filters
      const hasActiveFilters = currentPayload.attributeArray.length > 0 || currentPayload.attributeArraySort.length > 0;
      
      if (hasActiveFilters) {
        // CASE 2: Filters are applied - use existing filter payload
        const updatedPayload = {
          ...currentPayload,
          subcategoryName: id,
          page: myPage,
          regionId: regionId,
        };

        // For filtered results, don't update filter data on page changes
        fn(updatedPayload, false);
      } else {
        // CASE 1: No filters - simple pagination (20 products per page)
        const initialPayload = {
          subcategoryName: id,
          attributeArray: [],
          attributeArraySort: [],
          regionId: regionId,
          page: myPage,
          pageSize: 20, // Changed from 5 to 20 for Case 1
        };

        
        // Always update currentPayload for Case 1
        setCurrentPayload(initialPayload as any);
        
        // Update filter data only on initial load (page 1)
        const shouldUpdateFilters = myPage === 1;
   
        fn(initialPayload, shouldUpdateFilters);
      }
    } else {
      // console.log('Skipping API call - missing id or regionId:', { id, regionId });
    }
  }, [id, regionId, myPage]);

  useEffect(() => {
    if (productData?.length > 0) {
      // console.log('Setting sliderReady to true');
      setSliderReady(true);
    } else {
      // console.log('Setting sliderReady to false');
      setSliderReady(false);
    }
  }, [productData, loading, myPage]);

  // Reset slider when new page data loads
  useEffect(() => {
    if (sliderRef.current && productData.length > 0 && !loading) {
      
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        sliderRef.current?.slickGoTo(0);
        setCurrentScrollCount(1);
        setCurrentSlide(0);
      }, 100);
    }
  }, [myPage, productData.length, loading]); // Use productData.length instead of productData

  useEffect(() => {
    // Initialize filter values based on filterData
    const uniqueAttributeNames = Array.from(
      new Set(filterData?.map((filter: any) => filter.attributeName))
    );

    const newFilterValues = uniqueAttributeNames.map(
      (attributeName: string) => {
        const filteredValues: any = filterData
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
    setCurrentScrollCount(1);

    // Loop through each key in formik.values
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
    const payload = {
      subcategoryName: id,
      attributeArray,
      attributeArraySort,
      regionId: regionId,
      page: 1, // Reset to page 1 when filters change
      pageSize: 20, // Case 2 keeps pageSize of 5
    };

  

    // Reset pagination when filters change
    setMyPage(1);
    setCurrentScrollCount(1);
    setCurrentSlide(0);
    
    // Update payload state immediately before API call
    setCurrentPayload(payload as any);
    
    // Don't update filter data when applying filters
    fn(payload, false);

    // Update the state to trigger re-render
    setCurrentFilterValues(updatedFilterValues);
  };

  const goToPrev = (sliderRef: any) => {
    if (currentScrollCount > 1) {
      setCurrentScrollCount((prevCount) => prevCount - 1);
      sliderRef.current?.slickPrev();
    } else if (previous && myPage > 1 && !loading) {
      // Load previous page - prevent if already loading

      const prevPage = myPage - 1;
      setMyPage(prevPage);
      // Reset scroll count will happen in useEffect when new data loads
    } else {
      // console.log('Action: No action - at beginning or loading');
    }
  };

  // FIXED: goToNext function with better logic
  const goToNext = (sliderRef: any) => {    
    // Prevent action if already loading
    if (loading) {
      // console.log('Action blocked: Already loading');
      return;
    }
    
    // Get current slides to show based on responsive settings
    let CurrentSlidesToShow = 3; // default
    
    if (typeof window !== 'undefined') {
      if (window.innerWidth <= 540) {
        CurrentSlidesToShow = 1;
      } else if (window.innerWidth <= 768) {
        CurrentSlidesToShow = 1;
      } else {
        CurrentSlidesToShow = 3;
      }
    }
    
    const totalSlidesInCurrentPage = Math.ceil(productData?.length / CurrentSlidesToShow);
        if (currentScrollCount < totalSlidesInCurrentPage) {
      // Still items to scroll in current page
      
      setCurrentScrollCount((prevCount) => {
        const newCount = prevCount + 1;
   
        return newCount;
      });
      sliderRef.current?.slickNext();
    } else if (next) {
      // Need to load next page
    
      setMyPage((prevPage) => {
        const nextPage = prevPage + 1;
        return nextPage;
      });
      
      // Don't reset scroll count here - let useEffect handle it
    } else {
      // console.log('Action: No action - at end or no next page');
    }
  };

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1, // Changed from 3 to 1 for better control
    afterChange: (index: number) => {
      setCurrentSlide(index);
    },
    responsive: [
      {
        breakpoint: 3000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // Calculate if prev/next buttons should be disabled
  const getCurrentSlidesToShow = () => {
    if (window.innerWidth <= 540) return 1;
    if (window.innerWidth <= 768) return 1;
    return 3;
  };

  const isPrevDisabled = !previous && currentScrollCount <= 1;
  const isNextDisabled = !next && currentScrollCount >= Math.ceil(productData.length / getCurrentSlidesToShow());
  return (
    <>
      <div
        className="w-full mt-15 accessories-list-page section-padding"
        //style={{ maxWidth: "1440px", margin: "0 auto" }}
      >
        <div className="pb-10 pb-lg-10" style={{ paddingBottom: "2.5rem" }}>
          <h2
            className="font-bold text-dark flex justify-center text-center mainHeading"
            style={{
              fontWeight: "700",
              display: "flex",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            {currentSubcategory && Object.keys(currentSubcategory).length === 0
              ? id
              : handleTranslation(
                  "subcategoryName",
                  currentSubcategory,
                  selectedLanguage
                )}
            <span className="ms-2">
              {getTranslation(quizText.carouselComponentTitle, translations)}
            </span>

            {/* {id} */}
          </h2>
        </div>

        <div className="">
          <div className="mb-10 flex justify-center flex-wrap">
            {loading && initLoad ? (
              <FilterSkeleton numberOfInput={3} />
            ) : (
              <StepperAccessoryFilters
                handleChange={handleChange}
                filterValues={currentFilterValues}
              />
            )}
          </div>
          <div className="accessories-carousel">
            <div className="flex justify-center flex-wrap">
              {loading ? (
                <StepperSkeleton numberOfInput={3} />
              ) : (
                sliderReady && productData.length > 0 && (
                  <div className="container">
                    <div>
                      <Slider ref={sliderRef} {...settings}>
                        {productData?.map((product: any, index: number) => (
                          <div
                            key={`${product._id || product.id || index}-${myPage}`}
                            className="mb-10 product-container"
                            style={{ width: "31.33%" }}
                          >
                            <SingleProduct product={product} />
                          </div>
                        ))}
                      </Slider>
                      
                      {(productData?.length > 3 || next || previous) && (
                        <div className="prev-next-btn">
                          <button
                            className={`slick-prev show-slick-prev ${
                              isPrevDisabled ? "disabled" : ""
                            }`}
                            disabled={isPrevDisabled}
                            onClick={() => goToPrev(sliderRef)}
                          >
                            
                          </button>
                          <button
                            className={`slick-next show-slick-next ${
                              isNextDisabled ? "disabled" : ""
                            }`}
                            disabled={isNextDisabled}
                            onClick={() => goToNext(sliderRef)}
                          >
                            
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
          
          {!loading &&
            !initLoad &&
            filterData &&
            filterData?.length === 0 &&
            productData &&
            productData?.length === 0 && (
              <div className="container">
                <NoDataFound />
              </div>
            )}
        </div>
        <div className="container">
          <div
            style={{ position: "absolute", bottom: "0" }}
            className="homePageAlignment"
          >
            <BackToHomePage />
          </div>
        </div>
      </div>
    </>
  );
};
export default AccessoriesPage;
