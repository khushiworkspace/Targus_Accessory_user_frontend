import { useRouter } from "next/router";
import { useContext, useEffect, useRef, useState } from "react"; // Import useState and useEffect
import { getQuizProductsList, getSingleProductCompatibility } from "../../apis/productCompatibilty/productCompatibility";
import StepperSkeleton from "../../components/StepperSkeleton";
import { quizText } from "../../TotalStrings";
import { count } from "console";
import "../../app/globals.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../CarouselComponent/Carousel.css";
import "../product/Product.css";
import { getTranslation } from "../../utils";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
//import CustomPagination from "../../components/CustomPagination";
import Pagination from "../../components/CustomPagination";
import { toast } from "react-toastify";
import AccessoryFilters from "../product/filters";
import CompatibleAccessory from "../product/CompatibleAccessory";
import NoDataFound from "../../components/NoDataFound";
import CompatibleAccessoryQuiz from "./CompatibleAccessoryQuiz";
import { handleDecryptData } from "../../utils/dycryption";
import BackToHomePage from "../../components/BackToHome";

type TProductPageProps = {
  id: any;
  productData: any;
  generatedFilters: any;
  totalPages: any;
  allSubcategory:any;
  isNext: boolean,
  isPrevious: boolean;
};

const generateFilters = (subcategoryArray: any, subcategory2: any) => {
  let selectedFilters = subcategory2?.split(",");
  let temp = subcategoryArray.map((subcategory: any) => {
    return {
      subcategory: subcategory?.subcategoryName,
      isSelected: selectedFilters.includes(subcategory?._id),
      count: subcategory?.count,
      translations: subcategory?.translations,
      id: subcategory?._id,
    };
  });
  return temp;
};


export const getServerSideProps = async (context: any) => {
  const { query } = context;
  const { page, subcategory, regionId } = query;

  try {
    const response = await getQuizProductsList(page, subcategory, regionId); // Replace with your API endpoint
    const decryptedObject = handleDecryptData(response?.data?.data);
    if (!response?.data?.status) {
      toast.error("API returned unexpected data");
    }
    const productData = response?.data?.status
      ? decryptedObject?.data
      : [];
    const allSubcategory = response?.data?.status
      ? decryptedObject?.updatedAllSubcategory
      : [];
    const generatedFilters = generateFilters(allSubcategory, subcategory) || [];
    const totalPages = productData?.length || 0;

    const isNext = response?.data?.status ? decryptedObject?.isNext : false
    const isPrevious = response?.data?.status ? decryptedObject?.isPrevious :false

    return {
      props: {
        productData,
        allSubcategory: allSubcategory || [],
        generatedFilters,
        totalPages,
        isNext : isNext || false,
        isPrevious : isPrevious || false
      },
    };
  } catch (error) {
    console.error("Error fetching product data:", error);
    return {
      //notFound: true,
      props: {
        productData: [],
        allSubcategory:[],
         generatedFilters: [],
         isNext:false,
         isPrevious:false,
        totalPages: 0,
      },
    };
  }
};

const QuizProductsPage = ({
  productData,
  allSubcategory,
  generatedFilters,
  totalPages,
  isNext,
  isPrevious
}: TProductPageProps) => {
  // Get the product ID from the route parameter

  const { translations, selectedLanguage, retailer } =
    useContext(TranslationContext);

  const [loading, setLoading] = useState(false);
  //const [productData, setProductData] = useState<any>([]); // State to hold product data
  const [filters, setFilters] = useState(generatedFilters);
  const router = useRouter();
  const { isretailer, rid } = router.query;
  const { page, regionId, subcategory } = router.query;
  const { temp, retailerTemp } = router.query;
  //const [currentPage, setCurrentpage] = useState(1);
  const [totalPage, setTotalPage] = useState(totalPages);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentScrollCount, setCurrentScrollCount] = useState(1);
  const [myPage, setMyPage] = useState(1);
  const sliderRef2 = useRef<Slider | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);

  let temp2 = [];
  let retailerTemp2 = {};
  if (typeof temp === "string") {
    temp2 = JSON.parse(temp);
  }
  if (typeof retailerTemp === "string") {
    retailerTemp2 = JSON.parse(retailerTemp);
  }

  const settings ={
    dots:false,
    infinite: false,
    speed:500,
    slidesToShow:3,
    slidesToScroll:3,
    afterChange:(index: number) => setCurrentSlide(index),
    responsive: [
      {
        breakpoint: 3000,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]                
  }

  const goToPrev = (sliderRef: any) => {
    if (currentScrollCount > 1) {
      setCurrentScrollCount((prevCount) => prevCount - 1);
    } else if (currentScrollCount === 1) {
      if (myPage === 1) {
        return;
      } else {
        setMyPage((prevpage) => prevpage - 1); 
        router.push(
          `/quizProducts/?page=${myPage - 1}&regionId=${regionId}&limit=10&subcategory=${subcategory}`,
          `/quizProducts/?page=${myPage - 1}&regionId=${regionId}&limit=10&subcategory=${subcategory}`,
          { scroll: false }
        );
        return;
      }
    }
    sliderRef.current?.slickPrev();
  };

  const goToNext = (sliderRef: any) => {
    let CurrentSlidesToShow = sliderRef?.current?.props?.responsive.filter(
      (data: any) => data.breakpoint == sliderRef?.current?.state.breakpoint
    )?.[0]?.settings?.slidesToShow;
    if (currentScrollCount < Math.ceil(totalPages/CurrentSlidesToShow)) {
      setCurrentScrollCount((prevCount) => prevCount + 1);
    } else if (currentScrollCount === Math.ceil(totalPages/CurrentSlidesToShow)) {

      setMyPage((prevPage) => prevPage + 1);
      router.push(
        `/quizProducts/?page=${myPage + 1}&regionId=${regionId}&limit=10&subcategory=${subcategory}`,
        `/quizProducts/?page=${myPage + 1}&region=${regionId}&limit=10&subcategory=${subcategory}`,
        { scroll: false }
      );
      setCurrentScrollCount(1);
      sliderRef.current?.slickGoTo(0);
      return;
    }
    sliderRef.current?.slickNext();
  };


  const responsiveSettings = [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 540,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ];

  useEffect(() => {
    setFilters(generatedFilters);
    setTotalPage(totalPages);
  }, [generatedFilters, totalPages]);

  const handleChange = (index: number) => {
    const updatedFilters: any = [...filters];
    updatedFilters[index].isSelected = !updatedFilters[index].isSelected;
    const temp2 = updatedFilters?.filter((temp: any) => temp.isSelected);
    let subcategoryFilterForUrl = temp2?.map((item: any) => item.id).join(",");
    setFilters(updatedFilters);
    router.push(
      `/quizProducts/?page=${currentPage}&regionId=${regionId}&limit=10&subcategory=${subcategoryFilterForUrl}`,
      `/quizProducts/?page=${currentPage}&regionId=${regionId}&limit=10&subcategory=${subcategoryFilterForUrl}`,
    );
  };

  return (
    <div className="w-full compatible-accessory">
      {/* <div className="container">
        <div className="pb-10 pb-lg-10">
          <h2 className="capitalize mt-5">
           {getTranslation(quizText.compatibleProductTitle, translations)}
            
          </h2>
        </div>
      </div> */}

      <div className="container">
        <div className="setFlex">
          <div className="md-4 left-filter-side">
            <AccessoryFilters
              handleChange={handleChange}
              filterValues={filters}
            />
          </div>
          <div className="right-productList-side">
            <div className="mb-10">
              <div className="flex justify-start flex-wrap compatible-container dont-know-answer compatible-carousel">
                {loading ? (
                  <StepperSkeleton numberOfInput={5} />
                ) : (
                  <>
                    <div className="container">
                      {/* <h2 className="mb-5">
                        {getTranslation(
                          quizText?.targusRecommendation,
                          translations
                        )}
                      </h2> */}
                      {productData.length ===
                      0 ? (
                        <div className="container">
                            <NoDataFound />
                        </div>
                      ) : (
                        <div>
                          <Slider
                            ref={sliderRef2}
                            {...settings}
                            // dots={false}
                            // infinite={false}
                            // speed={500}
                            // slidesToShow={3}
                            // slidesToScroll={3}
                            // afterChange={(index: number) => setCurrentSlide(index)}
                            //responsive={responsiveSettings}
                          >
                            {productData.map(
                              (product: any, index: number) => (
                                <div
                                  key={index}
                                  className="mb-10 product-container"
                                  // style={{ width: "31.33%" }}
                                >
                                  <CompatibleAccessoryQuiz
                                    accessories={product}
                                    retailerTemp2={retailerTemp2}
                                  />
                                </div>
                              )
                            )}
                          </Slider>
                          {productData.length >
                            3 && (
                            <div className="prev-next-btn">
                              <button
                               className={`slick-prev show-slick-prev ${isPrevious || currentScrollCount > 1 ? '' : 'disabled'}`}
                               //className="slick-prev show-slick-prev"
                                onClick={() => goToPrev(sliderRef2)}
                              >
                                Prev
                              </button>
                              <button
                                className="slick-next show-slick-next"
                                onClick={() => goToNext(sliderRef2)}
                              >
                                Next
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div style={{position:"absolute",bottom:"0"}} className="homePageAlignment">
          <BackToHomePage />
        </div>
      </div>
    </div>
    
  );
};

export default QuizProductsPage;
