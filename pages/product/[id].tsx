import { useRouter } from "next/router";
import { useMemo } from "react";
import { useContext, useEffect, useRef, useState } from "react"; // Import useState and useEffect
import { getSingleProductCompatibility } from "../../apis/productCompatibilty/productCompatibility";
import StepperSkeleton from "../../components/StepperSkeleton";
import { quizText } from "../../TotalStrings";
import Accordion from "../../components/Accordion";
import { count } from "console";
import AccessoryFilters from "./filters";
import "../../app/globals.css";
import SingleProduct from "./CompatibleAccessory";
import CompatibleAccessory from "./CompatibleAccessory";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../CarouselComponent/Carousel.css";
import "./Product.css";
import { getTranslation } from "../../utils";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
//import CustomPagination from "../../components/CustomPagination";
import Pagination from "../../components/CustomPagination";
import { toast } from "react-toastify";
import { handleDecryptData } from "../../utils/dycryption";
import BackToHomePage from "../../components/BackToHome";
import Link from "next/link";
import { SearchVisibilityContext } from "../../components/SearchVisibilityProvider/SearchVisibilityProvider";
import Swal from "sweetalert2";

type TProductPageProps = {
  id: any;
  productData: any;
  generatedFilters: any;
  totalPages: any;
  isNext: boolean;
  isPrevious: boolean;
  totalPagesForTargusRecommendation: number;
  totalPagesForOtherRecommendation: number;
  Currentpage: number;
  productDetails: {
    brand?: string;
    model?: string;
    productFamily?: string;
    modelNumber?: string;
    productName?: string;
    manufacturerPartNumber?: string;
    icecat_product_name?: string;
    displayName?: string;
  };
  availableSubFilters: any[];
  dynamicFilters: any[];
};

const generateFilters = (subcategoryArray: any, subcategory2: any) => {
  let selectedFilters = subcategory2?.split(",");
  let temp = subcategoryArray.map((subcategory: any) => {
    return {
      subcategory: subcategory?.subcategoryName,
      isSelected: selectedFilters.includes(subcategory?._id),
      count: typeof subcategory?.count === 'undefined' ? 0 :
        typeof subcategory?.count === 'object' ? 0 :
          Number(subcategory?.count),
      translations: subcategory?.translations,
      id: subcategory?._id,
    };
  });
  return temp;
};



const ITEMS_PER_PAGE = 12;
export const getServerSideProps = async (context: any) => {
  const { query } = context;
  const { id, regionId, rid, page, subcategory, productId, casesSubcategory, activesubFilters, activeDynamicFilters } = query;
  const Currentpage = parseInt(page);
  
  console.log('=== Server Side Props ===');
  console.log('Query params:', query);


  const searchParams = {
    productName: id,
    productId: productId,
    regionId: regionId,
    retailerId: rid,
    page: page,
    pageSize: ITEMS_PER_PAGE,
    subcategory: subcategory,
    casesSubcategory: casesSubcategory,
    // activesubFilters: activesubFilters,
    activeDynamicFilters: activeDynamicFilters ? JSON.parse(activeDynamicFilters as string) : undefined
  };

  console.log('Search params object:', searchParams);

  if (typeof id !== "string") {
    return {
      notFound: true,
    };
  }
  
  try {
    const response = await getSingleProductCompatibility(searchParams);

    // const decryptedObject = handleDecryptData(response?.data?.data);
    const decryptedObject = response?.data?.data
      ? handleDecryptData(response.data.data)
      : {};
    // Extract product details 
    const productDetails = response?.data?.status ? {
      brand: decryptedObject?.[0]?.product?.brand || "",
      // model: decryptedObject?.[0]?.product?.model || "",
      productFamily: decryptedObject?.[0]?.product?.product_family || "",
      modelNumber: decryptedObject?.[0]?.product?.modelNumber || "",
      productName: decryptedObject?.[0]?.product?.productName || "",
      manufacturerPartNumber: decryptedObject?.[0]?.product?.manufacturerPartNumber || "",
      icecat_product_name: decryptedObject?.[0]?.product?.icecat_product_name || "",
      displayName: decryptedObject?.[0]?.product?.displayName || ""
    } : {};
    if (!response?.data?.status) {
      toast.error("API returned unexpected data");
    }



    const productData = response?.data?.status
      ? decryptedObject?.["0"]?.matchedAccessories
      : [];
    const allSubcategory = response?.data?.status
      ? decryptedObject?.["0"]?.allSubcategory
      : [];
    
    // Get available sub-filters from backend response
    let availableSubFilters = response?.data?.status && decryptedObject?.["0"]?.availableSubFilters
      ? decryptedObject["0"].availableSubFilters
      : [];

    const dynamicFilters = response?.data?.status && decryptedObject?.["0"]?.filters
      ? decryptedObject["0"].filters
      : [];

    const generatedFilters = generateFilters(allSubcategory, subcategory) || [];
    
    // Fallback: If backend doesn't send subFilters, generate from productData
    // This will work temporarily until backend is ready
    if (availableSubFilters.length === 0 && subcategory) {
      const selectedSubcategoryObj = allSubcategory?.find(
        (sub: any) => sub._id === subcategory
      );
      
      const subcategoryName = selectedSubcategoryObj?.subcategoryName?.toLowerCase() || '';
      if (subcategoryName.includes('laptop') && subcategoryName.includes('case')) {
        const subFilterSet = new Set<string>();
        
        productData?.forEach((product: any) => {
          if (product?.attributes && Array.isArray(product.attributes)) {
            product.attributes.forEach((attr: any) => {
              if (attr?.attributeName === 'Case Subcategory' && attr?.value) {
                subFilterSet.add(attr.value);
              }
            });
          }
        });
        
        availableSubFilters = Array.from(subFilterSet).map((value) => ({
          label: value,
          value: value,
        }));
      }
    }

    const totalPages = Math.ceil((productData?.length || 0) / ITEMS_PER_PAGE);
    const totalPagesForTargusRecommendation = Math.ceil(
      productData?.filter(
        (singleProduct: any) => singleProduct.mappedPercentage === 100
      ).length
    );
    const totalPagesForOtherRecommendation = Math.ceil(
      productData?.filter(
        (singleProduct: any) => singleProduct.mappedPercentage < 100
      ).length
    );

    const isNext = response?.data?.status
      ? decryptedObject?.["0"]?.isNext
      : false;
    const isPrevious = response?.data?.status
      ? decryptedObject?.["0"]?.isPrevious
      : false;
    // Calculate total pages based on ITEMS_PER_PAGE

    return {
      props: {
        id,
        productData,
        generatedFilters,
        totalPages,
        isNext,
        isPrevious,
        totalPagesForTargusRecommendation,
        totalPagesForOtherRecommendation,
        Currentpage,
        productDetails,
        availableSubFilters,
        dynamicFilters,
      },
    };
  } catch (error) {
    console.error("Error fetching product data:", error);
    toast.error("Error fetching product data");
    return {
      //notFound: true,
      props: {
        id,
        productData: [],
        generatedFilters: [],
        totalPages: 0,
        isNext: false,
        isPrevious: false,
        totalPagesForTargusRecommendation: 0,
        totalPagesForOtherRecommendation: 0,
        error: "Error fetching product data",
        Currentpage: 1,
        productDetails: {},
        availableSubFilters: [],
        dynamicFilters: [],
      },
    };
  }
};

const ProductPage = ({
  id,
  productData,
  generatedFilters,
  totalPages,
  isNext,
  isPrevious,
  totalPagesForTargusRecommendation,
  totalPagesForOtherRecommendation,
  Currentpage,
  productDetails,
  availableSubFilters,
  dynamicFilters,
}: TProductPageProps) => {
  const { translations } = useContext(TranslationContext);
  const { isSearchActive } = useContext(SearchVisibilityContext);

  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(generatedFilters);
  const [subFilters, setSubFilters] = useState<any[]>(availableSubFilters || []);
  const [allSubFilters, setAllSubFilters] = useState<any[]>(availableSubFilters || []);
  const activeSubFiltersRef = useRef<Record<string, string[]>>({});

  // State to persist the initial/full list of dynamic filters
  const [finalDynamicFilters, setFinalDynamicFilters] = useState<any[]>(dynamicFilters || []);

  const [priceSort, setPriceSort] = useState("high-to-low"); // Add price sort state
  const [brandSort, setBrandSort] = useState("Targus,Hyper,iStore"); // Add brand sort state with default values

  const router = useRouter();
  const { isretailer, rid } = router.query;
  const { regionId, subcategory, productId, casesSubcategory } = router.query;
  const { temp, retailerTemp } = router.query;
  // const { activesubFilters } = router.query

  // useEffect(() => {
  //   if (typeof window !== 'undefined') {
  //     console.log('Client activesubFilters from URL:', router.query.activesubFilters);
  //   }
  // }, [router.query.activesubFilters]);

  // Local state for instant UI feedback
  const [selectedCasesSubcategory, setSelectedCasesSubcategory] = useState<string>(
    (casesSubcategory as string) || ""
  );

  const [totalPage, setTotalPage] = useState(totalPages);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentScrollCount, setCurrentScrollCount] = useState(1);
  const sliderRef = useRef<Slider | null>(null);
  const sliderRef2 = useRef<Slider | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setFilters(generatedFilters);
    setTotalPage(totalPages);
    // Reset brand sort to default when filters change (new product search)
    setBrandSort("Targus,Hyper,iStore");
    setPriceSort("high-to-low");
  }, [generatedFilters, totalPages]);


  // Update sub-filters when availableSubFilters prop changes
  useEffect(() => {
    if (availableSubFilters && availableSubFilters.length > 0) {
      setAllSubFilters(prevFilters => {
        // Merge new filters with existing ones, avoiding duplicates
        const filterMap = new Map();

        // Add existing filters
        prevFilters.forEach(filter => {
          filterMap.set(filter.value, filter);
        });

        // Add new filters
        availableSubFilters.forEach(filter => {
          if (!filterMap.has(filter.value)) {
            filterMap.set(filter.value, filter);
          }
        });

        return Array.from(filterMap.values());
      });

      // Also update current subFilters
      setSubFilters(prevFilters => {
        const filterMap = new Map();
        prevFilters.forEach(filter => {
          filterMap.set(filter.value, filter);
        });
        availableSubFilters.forEach(filter => {
          if (!filterMap.has(filter.value)) {
            filterMap.set(filter.value, filter);
          }
        });
        return Array.from(filterMap.values());
      });
    }
  }, [availableSubFilters]);

  // Effect to manage dynamic filters persistence
  useEffect(() => {
    // If we have incoming dynamic filters
    if (dynamicFilters && dynamicFilters.length > 0) {
      // If there are NO active dynamic filters in the URL, it means we are in a "clean" state (or initial load)
      // So we should update our persistent list to match the fresh data from API
      if (!router.query.activeDynamicFilters) {
        setFinalDynamicFilters(dynamicFilters);
      }
      // If there ARE active dynamic filters, we DO NOT update finalDynamicFilters
      // This keeps the full list of options visible even when the API returns a restricted subset
    }
  }, [dynamicFilters, router.query.activeDynamicFilters]);

  // Reset finalDynamicFilters when product ID changes to ensure we don't show filters from previous product
  useEffect(() => {
    setFinalDynamicFilters(dynamicFilters || []);
  }, [id]);

  // Sync local state with URL param
  useEffect(() => {
    setSelectedCasesSubcategory((casesSubcategory as string) || "");
  }, [casesSubcategory]);

  // Debug logs
  // useEffect(() => {
  //   console.log('Available Sub Filters:', availableSubFilters);
  //   console.log('Selected Subcategory:', subcategory);
  //   console.log('Filters:', filters);
  // }, [availableSubFilters, subcategory, filters]);

  // Check if docking station is selected to show price sort
  const isDockingStationSelected = filters?.some(
    (filter: any) => filter.subcategory.toLowerCase() === 'docking station' && filter.isSelected
  );

  const isLaptopCasesSelected = filters?.some(
    (filter: any) => filter.subcategory.toLowerCase().includes('laptop') &&
      filter.subcategory.toLowerCase().includes('case') &&
      filter.isSelected
  );

  // Handle price sort change
  const handlePriceSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriceSort(e.target.value);
    // Add your price sorting logic here
  };

  // Handle brand sort change
  const handleBrandSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setBrandSort(e.target.value);
    // Add your brand sorting logic here
  };

  // Get unique brands from product data for brand filter options
  const getUniqueBrands = () => {
    const brands = new Set();
    productData?.forEach((product: any) => {
      if (product?.brand) {
        brands.add(product.brand);
      }
    });
    return Array.from(brands).sort();
  };

  // Generate brand filter options
  const brandOptions = [
    { value: "Targus", label: "Targus" },
    { value: "Hyper", label: "Hyper" },
    { value: "iStore", label: "iStore" },
    
    ...getUniqueBrands().map((brand: any) => ({
      value: brand,
      label: brand
    }))
  ];


  function generateContactUsUrl() {
    const selectedCategory = filters?.find(
      (filter: { isSelected: boolean }) => filter.isSelected === true
    )?.subcategory;

    const message = `The model ${id} was not found for the product subCategories ${selectedCategory}.`;
    return `${process.env.NEXT_APP_URL}/ContactUs?message=${message}`;
  }




  let temp2 = [];
  let retailerTemp2 = {};
  if (typeof temp === "string") {
    temp2 = JSON.parse(temp);
  }
  if (typeof retailerTemp === "string") {
    retailerTemp2 = JSON.parse(retailerTemp);
  }



  const goToPrev = async () => {
    if (isPrevious && Currentpage > 1) {

      const casesSubcategoryParam = casesSubcategory ? `&casesSubcategory=${encodeURIComponent(casesSubcategory as string)}` : '';
     
      try {
        // Show Swal loading
        Swal.fire({
          title: 'Loading...',
          html: 'Please wait while we fetch product details',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        await router.push(
          `/product/${id}?productId=${productId}&regionId=${regionId}&page=${Currentpage - 1}&subcategory=${subcategory}${casesSubcategoryParam}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
          undefined,
          { scroll: false }
        );

        // Wait a bit for page to load then close Swal
        await new Promise(resolve => setTimeout(resolve, 300));
        Swal.close();

      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load product details'
        });
      }

    }
  };

  const goToNext = async () => {
    if (isNext) {

      const casesSubcategoryParam = casesSubcategory ? `&casesSubcategory=${encodeURIComponent(casesSubcategory as string)}` : '';
     

      try {
        // Show Swal loading
        Swal.fire({
          title: 'Loading...',
          html: 'Please wait while we fetch product details',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        await router.push(
          `/product/${id}?productId=${productId}&regionId=${regionId}&page=${Currentpage + 1}&subcategory=${subcategory}${casesSubcategoryParam}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
          undefined,
          { scroll: false }
        );

        // Wait a bit for page to load then close Swal
        await new Promise(resolve => setTimeout(resolve, 300));
        Swal.close();

      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load product details'
        });
      }

    }
  };

  // useEffect(() => {
  //   router.push(
  //     `/product/${id}?regionId=${regionId}&page=${myPage}&subcategory=${subcategory}`,
  //     `/product/${id}?regionId=${regionId}&page=${myPage}&subcategory=${subcategory}`,
  //     { scroll: false }
  //   );
  // }, [myPage]);



  useEffect(() => {
    setTotalPage(totalPages);
  }, [totalPages]);


  const handleChange = async (index: number) => {
    try {
      const updatedFilters = filters.map((filter: any, i: any) => ({
        ...filter,
        isSelected: i === index ? !filter.isSelected : false, // only toggle clicked one, others false
      }));

      setFilters(updatedFilters);

      const selected = updatedFilters.find((f: any) => f.isSelected);

      const subcategoryFilterForUrl = selected ? selected.id : "";

      // Reset brand sort to default when filter changes
      setBrandSort("Targus,Hyper,iStore");
      setPriceSort("high-to-low");

      // Show Swal loading
      Swal.fire({
        title: 'Loading...',
        html: 'Please wait while we fetch product details',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Reset casesSubcategory when changing main category
      await router.push(
        `/product/${id}?productId=${productId}&regionId=${regionId}&page=${currentPage}&pageSize=10&subcategory=${subcategoryFilterForUrl}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
        undefined,
        { scroll: false }
      );


      // Wait a bit for page to load then close Swal
      await new Promise(resolve => setTimeout(resolve, 300));
      Swal.close();

    } catch (error) {
      Swal.close(); // Close loading if error occurs

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load product details'
      });
    }
  };


  const handleSubFilterChange = async (casesSubcategoryValue: string) => {
    try {
      // Instantly update local state for immediate UI feedback
      const newCasesSubcategory = selectedCasesSubcategory === casesSubcategoryValue ? "" : casesSubcategoryValue;
      setSelectedCasesSubcategory(newCasesSubcategory);
      
      const casesSubcategoryParam = newCasesSubcategory ? `&casesSubcategory=${encodeURIComponent(newCasesSubcategory)}` : '';
      // Show Swal loading
      Swal.fire({
        title: 'Loading...',
        html: 'Please wait while we fetch product details',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // API call will be made automatically through router change
      await router.push(
        `/product/${id}?productId=${productId}&regionId=${regionId}&page=1&subcategory=${subcategory}${casesSubcategoryParam}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
        undefined,
        { scroll: false }
      );

      // Wait a bit for page to load then close Swal
      await new Promise(resolve => setTimeout(resolve, 300));
      Swal.close();

    } catch (error) {
      Swal.close(); // Close loading if error occurs

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load product details'
      });
    }
  };

  function filterProducts(
    productData: any[],
    filters: any[],
    isMappedPercentage100: boolean
  ) {
    const selectedFilter = filters?.find((filter: any) => filter.isSelected);

    let filteredProducts = productData?.filter((singleProduct: any) => {
      const mappingCondition = selectedFilter
        ? singleProduct.mappedPercentage >= 50
        : isMappedPercentage100
          ? singleProduct.mappedPercentage === 100
          : singleProduct.mappedPercentage < 100;

      return mappingCondition;
    });

    // Apply brand filtering
    if (brandSort && brandSort !== "all") {
      if (brandSort === "Targus,Hyper,iStore") {
        const preferredBrands = ["Targus", "Hyper", "iStore"];
        filteredProducts = filteredProducts?.filter((product: any) =>
          preferredBrands.includes(product?.brand)
        );
      } else {
        filteredProducts = filteredProducts?.filter((product: any) =>
          product?.brand === brandSort
        );
      }
    }

    // Apply price sorting
    if (priceSort && isDockingStationSelected) {
      filteredProducts = filteredProducts?.sort((a: any, b: any) => {
        const priceA = parseFloat(a?.price) || 0;
        const priceB = parseFloat(b?.price) || 0;

        if (priceSort === "high-to-low") {
          return priceB - priceA;
        } else {
          return priceA - priceB;
        }
      });
    }

    return filteredProducts;
  }

  // Updated format product details
  const formatProductDetails = () => {
    const { brand, productFamily, modelNumber, productName, manufacturerPartNumber, icecat_product_name, displayName } = productDetails || {};
    const details = [];

    /* if (!productFamily && !icecat_product_name && productName) {

      if (productName) details.push(productName.trim())
      if (modelNumber) details.push(`(${modelNumber.trim()})`);
    }
    else {
      if (brand) details.push(brand.trim());
      if (productFamily) details.push(productFamily.trim());
      if (icecat_product_name) details.push(icecat_product_name.trim())
      if (manufacturerPartNumber) details.push(`(${manufacturerPartNumber.trim()})`);
    } */
    details.push(displayName?.trim())

    return details.length > 0 ? details.join("  ") : id;
  };

  const selectedFilterName = filters?.find(
    (filter: { isSelected: boolean }) => filter.isSelected === true
  )?.subcategory;



  // const handleSubFiltersUpdate = async (filters: Record<string, string[]>) => {
  //   activeSubFiltersRef.current = filters;
  //   // const activesubFiltersParam = filters && Object.keys(filters).length > 0 ? `&activesubFilters=${encodeURIComponent(JSON.stringify(filters))}` : '';
  //   const casesSubcategoryParam = selectedCasesSubcategory ? `&casesSubcategory=${encodeURIComponent(selectedCasesSubcategory)}` : '';
  //   const activeDynamicFiltersParam = router.query.activeDynamicFilters ? `&activeDynamicFilters=${router.query.activeDynamicFilters}` : '';

  //   // Check if parameters have actually changed to avoid unnecessary redirects
  //   const currentActiveSubFilters = router.query.activesubFilters;
  //   const newActiveSubFilters = filters && Object.keys(filters).length > 0 ? JSON.stringify(filters) : undefined;
  //   if (
  //     (router.query.page === '1' || !router.query.page) &&
  //     currentActiveSubFilters === newActiveSubFilters &&
  //     (router.query.casesSubcategory || '') === (selectedCasesSubcategory || '')
  //   ) {
  //     return;
  //   }

  //   try {
  //     Swal.fire({
  //       title: 'Loading...',
  //       html: 'Please wait while we fetch product details',
  //       allowOutsideClick: false,
  //       showConfirmButton: false,
  //       didOpen: () => {
  //         Swal.showLoading();
  //       }
  //     });
  //     await router.push(
  //       `/product/${id}?productId=${productId}&regionId=${regionId}&page=1&subcategory=${subcategory}${casesSubcategoryParam}${activesubFiltersParam}${activeDynamicFiltersParam}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
  //       undefined,
  //       { scroll: false }
  //     );
  //     await new Promise(resolve => setTimeout(resolve, 300));
  //     Swal.close();
  //   } catch (error) {
  //     Swal.close();
  //     Swal.fire({
  //       icon: 'error',
  //       title: 'Error',
  //       text: 'Failed to load product details'
  //     });
  //   }
  // };

  const handleDynamicFiltersUpdate = async (formattedFilters: any[]) => {
    const activeDynamicFiltersParam = formattedFilters && formattedFilters.length > 0 ? `&activeDynamicFilters=${encodeURIComponent(JSON.stringify(formattedFilters))}` : '';
    const casesSubcategoryParam = selectedCasesSubcategory ? `&casesSubcategory=${encodeURIComponent(selectedCasesSubcategory)}` : '';
    // const activesubFiltersParam = router.query.activesubFilters ? `&activesubFilters=${router.query.activesubFilters}` : '';

    const currentActiveDynamicFilters = router.query.activeDynamicFilters;
    const newActiveDynamicFilters = formattedFilters && formattedFilters.length > 0 ? JSON.stringify(formattedFilters) : undefined;

    if (
      (router.query.page === '1' || !router.query.page) &&
      currentActiveDynamicFilters === newActiveDynamicFilters
    ) {
      return;
    }

    try {
      Swal.fire({
        title: 'Loading...',
        html: 'Please wait while we fetch product details',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });
      await router.push(
        `/product/${id}?productId=${productId}&regionId=${regionId}&page=1&subcategory=${subcategory}${casesSubcategoryParam}${activeDynamicFiltersParam}${isretailer ? `&isretailer=${isretailer}` : ""}${rid ? `&rid=${rid}` : ""}`,
        undefined,
        { scroll: false }
      );
      await new Promise(resolve => setTimeout(resolve, 300));
      Swal.close();
    } catch (error) {
      Swal.close();
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load product details'
      });
    }
  };
  return (
    <div className="w-full mt-15    compatible-accessory">
      <div className="container">
        {!isSearchActive && (
          <>
            <div className="pb-5 pb-lg-5" style={{ borderBottom: "1px solid #D9D9D9" }}>
              <h2 className="capitalize">
                <strong>{getTranslation(quizText.compatibleProductTitle, translations)}</strong>
                {":"} {formatProductDetails()}
              </h2>
            </div>

            <div className="container" style={{ marginTop: "30px", paddingInline: "0px" }}>
              <div className="setFlex">
                {/* Left Side - Filters */}
                <div className="md-4 left-filter-side">
                  <AccessoryFilters
                    handleChange={handleChange}
                    filterValues={filters}
                    // onSubFiltersChange={handleSubFiltersUpdate}
                    dynamicFilters={finalDynamicFilters}
                    onDynamicFilterChange={handleDynamicFiltersUpdate}
                  />

                  {/* Sub-filters - Use allSubFilters to keep all options visible */}
                  {allSubFilters.length > 0 && isLaptopCasesSelected && (
                    <div className="me-4" style={{ marginTop: "20px" }}>
                      <Accordion
                        title="Cases Subcategory"
                        opened={true}
                        htmlContent={
                          <div className="flex flex-col justify-between">
                            {allSubFilters.map((subFilterItem: any, index: number) => (
                              <div key={index} className="flex flex-row custom-checkbox">
                                <label
                                  className={`filter-label mb-3 cursor-pointer container`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedCasesSubcategory === subFilterItem.value}
                                    onChange={() => handleSubFilterChange(subFilterItem.value)}
                                    className="me-2"
                                  />
                                  {subFilterItem.label}
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            ))}
                          </div>
                        }
                      />
                    </div>
                  )}
                </div>

                {/* Right Side - Product Grid */}
                <div className="right-productList-side">
                  <div className="mb-10">
                    <div className="container">

                      {/* Updated header with both price and brand sort filters */}
                      <div
                        className="flex items-center justify-between mb-2"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "10px",
                          flexWrap: "wrap",
                          gap: "15px"
                        }}
                      >
                        <h2 className="mb-0" style={{ margin: 0, flex: "1" }}>
                          {getTranslation(quizText?.targusRecommendation, translations)}
                        </h2>



                        {/* Sort Filters Container */}
                        <div
                          className="sort-filters-container"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                            flexWrap: "wrap"
                          }}
                        >
                          {/* Brand Sort Filter */}


                          {isDockingStationSelected && (
                            <div
                              className="sort-filters-container"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "15px",
                                flexWrap: "wrap"
                              }}
                            >
                              {/* Brand Sort Filter */}
                              <div
                                className="brand-sort-container"
                                style={{
                                  minWidth: "200px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px"
                                }}
                              >
                                <label
                                  htmlFor="brand-sort"
                                  style={{
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    whiteSpace: "nowrap"
                                  }}
                                >
                                  Sort by Brand:
                                </label>
                                <select
                                  id="brand-sort"
                                  className="p-2 border rounded"
                                  value={brandSort}
                                  onChange={handleBrandSortChange}
                                  style={{
                                    padding: "8px 12px",
                                    border: "1px solid #ccc",
                                    borderRadius: "4px",
                                    backgroundColor: "white",
                                    fontSize: "14px",
                                    cursor: "pointer",
                                    minWidth: "180px"
                                  }}
                                >
                                  {brandOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                      {option.label}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Price Sort Filter */}
                              <div
                                className="price-sort-container"
                                style={{
                                  minWidth: "200px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px"
                                }}
                              >
                                <label
                                  htmlFor="price-sort"
                                  style={{
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    whiteSpace: "nowrap"
                                  }}
                                >
                                  Sort by Price:
                                </label>
                                <select
                                  id="price-sort"
                                  className="p-2 border rounded"
                                  value={priceSort}
                                  onChange={handlePriceSortChange}
                                  style={{
                                    padding: "8px 12px",
                                    border: "1px solid #ccc",
                                    borderRadius: "4px",
                                    backgroundColor: "white",
                                    fontSize: "14px",
                                    cursor: "pointer",
                                    minWidth: "150px"
                                  }}
                                >
                                  <option value="high-to-low">Highest to Lowest</option>
                                  <option value="low-to-high">Lowest to Highest</option>
                                  <option value="low-to-high">Alphabetical : A To Z</option>
                                  <option value="low-to-high">Alphabetical : Z To A</option>
                                </select>
                              </div>
                              <button className="border border-sky-400 text-sky-400 rounded-md hover:bg-sky-400 hover:text-white transition-colors duration-200" style={{ paddingBlock: "4px", paddingInline: "5px" }}>Clear All</button>

                            </div>
                          )}

                        </div>
                      </div>

                      <hr />

                      {selectedFilterName && (selectedFilterName == 'docking station' || selectedFilterName == 'usb-hub') && (
                        <p className="text-[#00b5e2] mt-5" style={{ marginBottom: "10px", fontStyle: "italic", fontSize: "14px" }}>
                          {getTranslation(quizText.compatibilityPageResultNote, translations)}
                        </p>
                      )}


                      {!productData || productData.length === 0 ? (
                        <div style={{ paddingInline: "8px", paddingBlock: '22px', textAlign: "center" }}>
                          <p className="assistantcontent" style={{ fontSize: "20px", marginBottom: "20px" }}>
                            {getTranslation(quizText.noResultFound, translations)}
                          </p>
                          <Link
                            href={generateContactUsUrl()}
                            style={{
                              display: "inline-block",
                              padding: "15px 60px",
                              fontSize: "16px",
                              color: "#00b5e2",
                              backgroundColor: "#fff",
                              border: "1px solid #00b5e2",
                              borderRadius: "6px",
                              textDecoration: "none",
                              transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#00b5e2";
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#fff";
                              e.currentTarget.style.color = "#00b5e2";
                            }}
                          >
                            {getTranslation(quizText.contactUsProduct, translations)}
                          </Link>
                          <p className="assistantcontent" style={{ fontSize: "20px", marginTop: "20px" }}>
                            {getTranslation(quizText.assistContent, translations)}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <div className="product-grid">
                            {filterProducts(productData, filters, true).map(
                              (product: any, index: number) => (
                                <div key={index} className="product-container">
                                  <CompatibleAccessory
                                    accessories={product}
                                    retailerTemp2={retailerTemp2}
                                    productId={id}
                                    productName={formatProductDetails()}
                                  />
                                </div>
                              )
                            )}
                          </div>

                          {(isPrevious || isNext) && (

                            <div className="pagination-buttons mx-0 my-0">
                              {isPrevious && (
                                <button
                                  className={`slick-prev ${isPrevious ? "" : "disabled"}`}
                                  onClick={goToPrev}
                                  disabled={!isPrevious}
                                >
                                </button>
                              )}
                              {isNext && (
                                <button
                                  className={`slick-next ${isNext ? "" : "disabled"}`}
                                  onClick={goToNext}
                                  disabled={!isNext}
                                >
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  {/* <div className="mb-10">
                    <div className="flex justify-start flex-wrap compatible-container compatible-carousel">
                      {loading ? (
                        <StepperSkeleton numberOfInput={5} />
                      ) : (
                        <>
                          <div className="container">
                            <h2 className="mb-5">
                              {getTranslation(
                                quizText?.otherRecommendation,
                                translations
                              )}
                            </h2>
                            {filterProducts(productData, filters, false).length ===
                            0 ? (
                              <p style={{ fontSize: "20px" }}>
                                {getTranslation(quizText.noResultFound, translations)}
                              </p>
                            ) : (
                              <div>
                                <Slider
                                  ref={sliderRef}
                                  dots={false}
                                  infinite={false}
                                  speed={500}
                                  rows={2}
                                  slidesToShow={Math.min(
                                    3,
                                    filterProducts(productData, filters, false)
                                      ?.length
                                  )}
                                  slidesToScroll={3}
                                  afterChange={(index: number) =>
                                    setCurrentSlide(index)
                                  }
                                  responsive={responsiveSettings}
                                >
                                  {filterProducts(productData, filters, false).map(
                                    (product: any, index: number) => (
                                      <div
                                        key={index}
                                        className="mb-10 product-container"
                                        // style={{ width: "31.33%" }}
                                      >
                                        <CompatibleAccessory
                                          accessories={product}
                                          retailerTemp2={retailerTemp2}
                                        />
                                      </div>
                                    )
                                  )}
                                </Slider>
                                {filterProducts(productData, filters, false).length >
                                  3 && (
                                  <div className="prev-next-btn">
                                    <button
                                      className={`slick-prev show-slick-prev ${
                                        isPrevious || currentScrollCount > 1
                                          ? ""
                                          : "disabled"
                                      }`}
                                      // className="slick-prev show-slick-prev"
                                      onClick={() => goToPrev(sliderRef)}
                                    >
                                      Prev
                                    </button>
                                    <button
                                      className="slick-next show-slick-next"
                                      onClick={() =>
                                        goToNext(
                                          sliderRef,
                                          totalPagesForOtherRecommendation
                                        )
                                      }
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
                  </div> */}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="container  p-2">
        <div style={{ position: "absolute", bottom: "0" }} className="homePageAlignment">
          <BackToHomePage />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
