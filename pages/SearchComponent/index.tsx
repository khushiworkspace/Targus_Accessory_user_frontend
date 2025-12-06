import React, { useState, useContext, useRef, useEffect } from "react";
import Image from "next/image";
import SearchResultsList from "./searchresultList";
import { getProduct } from "../../apis/productCompatibilty/productCompatibility";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import TooltipContent from "../../components/Tooltip";
import { handleDecryptData } from "../../utils/dycryption";
import { useRouter } from "next/router";
import "./searchresults.css";
import Swal from 'sweetalert2'
import { SearchVisibilityContext } from "../../components/SearchVisibilityProvider/SearchVisibilityProvider";
import Link from "next/link";
import debounce from "lodash/debounce";
import SearchInfoModalDialogs from "../../components/modalDialogs/index";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleInfo, faComment, faCommentDots } from '@fortawesome/free-solid-svg-icons';

type TSearchComponentProps = {
  searchDescription: any;
};

type ResultItem = {
  _id: string;
  brand: string;
  productName: string;
  product_family: string;
  product_code: string;
  manufacturerPartNumber: string;
  icecat_product_name: string;
  modelNumber: string;
  displayName: string;
  isMaster: boolean;
};

const SearchComponent = ({ searchDescription }: TSearchComponentProps) => {
  const [productList, setProductList] = useState<ResultItem[]>([]);
  const [searchString, setSearchString] = useState("");
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isRequestPending, setIsRequestPending] = useState(false);
  //const [shouldShowResults, setShouldShowResults] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const router = useRouter();
  const isRootUrl = router.pathname === "/";

  const { translations, regionList, renderRetailer } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;

  const { setIsSearchActive } = useContext(SearchVisibilityContext);

  const handleCloseSearchList = () => {
    setIsTooltipVisible(false);
  };

  const fetchProducts = async (searchValue: string, page: number, append: boolean = false) => {
    if (searchValue.length >= 2) {
      try {
        // Set loading states
        //setShouldShowResults(true);
        setIsRequestPending(true);
        if (append) {
          setIsLoadingMore(true);
        } else {
          setIsSearching(true);
          //setProductList([]);
        }
        setError(null);

        // API call
        const response = await getProduct(`search=${searchValue}&region=${regionId}&page=${page}&limit=30`);
        const decryptedObject = handleDecryptData(response?.data?.data);

        if (response.data.status) {
          const newProducts = Array.isArray(decryptedObject?.data)
            ? decryptedObject.data.map((item: any) => ({
              _id: item._id,
              brand: item.brand,
              productName: item.productName,
              product_family: item.product_family,
              product_code: item.product_code,
              manufacturerPartNumber: item.manufacturerPartNumber,
              icecat_product_name: item.icecat_product_name,
              modelNumber: item.modelNumber,
              displayName: item.displayName,
              isMaster: item.isMaster || false,
            }))
            : [];

          if (newProducts.length === 0) {
            // No products found scenario
            setError("No products found. Please try a different search.");
            setProductList([]);
            setHasMore(false);
          } else {
            // Products found
            setProductList(prev => append ? [...prev, ...newProducts] : newProducts);
            setHasMore(newProducts.length === 30);
          }
        } else {
          // API status false
          setError("Failed to load products. Please try again.");
          setProductList([]);
          setHasMore(false);
        }
      } catch (error) {
        // Network or other error
        console.log(error);
        setError("An error occurred. Please check your connection and try again.");
        setProductList([]);
      } finally {
        // Reset loading states
        if (append) {
          setIsLoadingMore(false);
        } else {
          setIsSearching(false);
        }
        setIsRequestPending(false);
      }
    } else {
      // Clear results for short search strings
      setProductList([]);
      setHasMore(true);
      setError(null);
    }
  };

  // const debouncedFetch = useCallback(
  //   debounce((searchValue: string, page: number, append: boolean) => {
  //     fetchProducts(searchValue, page, append);
  //   }, 800),
  //   []
  // );

  const debouncedSearch = debounce((searchValue: string, page: number, append: boolean) => {
     setCurrentPage(1);
     fetchProducts(searchValue, page, append);
  }, 500);

  useEffect(() => {
    debouncedSearch(searchString, currentPage, false);

     return () => {
       debouncedSearch.cancel();
     };
   }, [searchString]);


  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchString(newValue);

    // Set search active state based on input
    setIsSearchActive(newValue.length > 0);

    if (newValue.length < 2) {
      setProductList([]);
      setError(null);
      setHasMore(true);
    }else{

    }
  };


  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchProducts(searchString, nextPage, true);
  };

  const handleSearchResultClick = () => {
    setProductList([]);
    setSearchString("");
    setCurrentPage(1);
    setHasMore(true);
    setError(null);
    setIsSearchActive(false); // Reset search active state
  };

  let bannerClassNames = "top-banner-image";
  if (isRootUrl && renderRetailer) {
    bannerClassNames += " alter-retail";
  }

  //!isSearching &&
  const shouldShowResults = Array.isArray(productList) && productList.length > 0;

  const handleSearchOnEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isRequestPending) {
      handleSearchTrigger();
    }
  };

  const IconSection = () => {
    return (
      <div className="globle-search-icons">
        {/* Icon 1 */}
        <div className="search-icon" onClick={() => setIsModalOpen(true)}>
          <FontAwesomeIcon icon={faCircleInfo} size="sm" color="white" />
          <div className="icon-text">{getTranslation(quizText.howToUse, translations)}</div>
        </div>

        {/* Icon 2 */}
        <div className="search-icon">
          <Link
            href={{ pathname: `/ContactUs`, query: regionList }}
          >
            <FontAwesomeIcon icon={faCommentDots} size="sm" color="white" />
            <div className="icon-text">{getTranslation(quizText.cantFindYourDevice, translations)}</div>
          </Link>
        </div>
      </div>
    );
  };




  const handleSearchTrigger = async () => {
    if (searchString.length >= 2) {
      setCurrentPage(1);
      setProductList([]);

      let timerInterval: NodeJS.Timeout;
      let secondsElapsed = 0;
      const customStyle = document.createElement('style');
      customStyle.innerHTML = `
        .swal2-loader {
          border-color: #4e008e transparent #4e008e transparent !important;
         
        }
          .swal2-container {
          width: 100vw !important;
          height: 500vh !important;
          z-index: 9999;
          align-items: flex-start !important;
          position: fixed !important;
          top: 22% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
        }
       
      `;
      document.head.appendChild(customStyle);
      // Show SweetAlert loader with timer
      Swal.fire({
        title: 'Searching...',
        html: `
          <div>Please wait while we search for your results.</div>
          
        `,
        allowOutsideClick: false,
        showConfirmButton: false,
        willOpen: () => {
          Swal.showLoading();

          // Start the timer
          const timerElement = Swal.getHtmlContainer()?.querySelector('.timer');
          timerInterval = setInterval(() => {
            secondsElapsed++;
            if (timerElement) {
              timerElement.textContent = secondsElapsed.toString();
            }
          }, 1000);
        },
        willClose: () => {
          // Clean up timer when alert closes
          clearInterval(timerInterval);
        }
      });

      try {
        // Wait for the API call to complete
        await fetchProducts(searchString, 1, false);

        // Close the loader after getting response
        Swal.close();

        // If search took more than 5 seconds, show a message
        if (secondsElapsed > 5) {
          Swal.fire({
            icon: 'success',
            title: 'Search Complete',
            // text: `Search completed in ${secondsElapsed} seconds`,
            showConfirmButton: true,
            timer: 500
          });
        }

      } catch (error) {
        // Close loader and show error with time taken
        Swal.fire({
          icon: 'error',
          title: 'Error',
          html: `
            <div>An error occurred while fetching data.</div>
            <div class="mt-2">Time elapsed: ${secondsElapsed} seconds</div>
          `,
          showConfirmButton: true
        });
      }
    } else {
      setProductList([]);
      setError(getTranslation(quizText.searhMinimumTextRequired, translations));
    }
  };
  return (
    <div className={bannerClassNames}>
      <div className="container">
        <div className="banner-heading-input">
          <div className="banner-heading">
            <h1 className="mb-10 text-white">
              {getTranslation(quizText.searchTitle, translations)}
            </h1>
            <p className="mb-10 text-white">
              {getTranslation(searchDescription, translations)}
            </p>
          </div>

          <div className="banner-input position-relative">
            <div className="relative">
              <input
                type="text"
                // disabled={isRequestPending}
                placeholder={getTranslation(quizText.searchInputPlaceholder, translations)}
                value={searchString || ""}
                //onChange={handleSearchInputChange}
                onChange={(e) => setSearchString(e.target.value)}
                onKeyDown={handleSearchOnEnter}
                className="w-full h-12 px-4 rounded-lg bg-white bg-opacity-90 pr-24 focus:outline-none"
                onFocus={(e) => {
                  e.target.style.outline = "none";
                }}
              />
              {/* <Image
                className="object-cover cursor-pointer exclamation-icon position-absolute top-1/2 right-4 transform -translate-y-1/2"
                alt="exclamation"
                src={"/assets/images/exclamation-icon.svg"}
                onClick={() => setIsTooltipVisible(true)}
                width={100}
                height={100}
                loading="eager"
                priority={true}
              /> */}

              {/*<button
                onClick={handleSearchTrigger}
                disabled={isRequestPending}
                className="absolute right-16 max-sm:right-0 max-sm:relative max-sm:w-full max-sm:mt-2
                  top-4 max-sm:top-0 py-3 px-6 max-sm:py-2 max-sm:px-4 
                  bg-[#4e008e] text-white rounded-lg 
                  hover:bg-[#4e008e] transition-colors 
                  disabled:opacity-50 
                  max-sm:text-sm" // Responsive button styles
              >
                 {getTranslation(quizText.search, translations)}
              </button>*/}

            </div>
            

            {isSearching && !shouldShowResults && (
              <div className="loader-container" >
                {/* <div className="loader"></div> */}
              </div>
            )}


            {error && (
              <div className="error-message text-[#00b5e2]  text-xl my-3">
                {error === "No products found. Please try a different search." ? (
                  <>
                    {getTranslation(quizText.noProductSearchText, translations)}{' '}
                    <Link
                      href={{ pathname: '/ContactUs', query: regionList }}
                      className="underline font-semibold text-[#00b5e2] hover:text-[#00b5e2]/80 cursor-pointer"
                      onClick={() => {
                        setSearchString("");
                        setError(null);
                        setIsSearchActive(false);
                      }}
                    >
                      {getTranslation(quizText.contactUs, translations)}
                    </Link>
                    {' '}{getTranslation(quizText.forAssistance, translations)}
                  </>
                ) : (
                  error
                )}
              </div>
            )}

            {shouldShowResults && (
              <div className="search-results-container">
                <SearchResultsList
                  results={productList}
                  handleSearchResultClick={handleSearchResultClick}
                  handleLoadMore={handleLoadMore}
                  hasMore={hasMore}
                  isLoadingMore={isLoadingMore}
                />
              </div>
            )}

            {/* {isTooltipVisible && (
              <div className="tooltip-content">
                <TooltipContent handleCloseSearchList={handleCloseSearchList} />
              </div>
            )} */}
            <SearchInfoModalDialogs open={isModalOpen} setOpen={setIsModalOpen}  />
          </div>
          <IconSection />
        </div>
        
      </div>
      
    </div>
  );
};

export default SearchComponent;