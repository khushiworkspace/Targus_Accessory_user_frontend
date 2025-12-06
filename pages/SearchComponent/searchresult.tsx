"use client";
import { useContext } from "react";
import Link from "next/link";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { MouseEventHandler } from "react";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import { SearchVisibilityContext } from "../../components/SearchVisibilityProvider/SearchVisibilityProvider";

const SearchResult = ({ result, handleSearchResultClick }: { result: any, handleSearchResultClick: any }) => {
  const { retailer, regionList, renderRetailer } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;
  const { _id: rid }: any = retailer;
  const { setIsSearchActive } = useContext(SearchVisibilityContext);
  const router = useRouter();

  const handleClick = async () => {
    try {
      handleSearchResultClick();
      setIsSearchActive(true);

      Swal.fire({
        title: 'Loading...',
        html: 'Please wait while we fetch product details',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      await router.push({
        pathname: `/product/${result?._id}`,
        query: {
          //productId: result?._id,
          regionId: regionId,
          page: 1,
          pageSize: 10,
          subcategory: "",
          ...(renderRetailer ? { isretailer: renderRetailer, rid } : {})
        }
      });

      await new Promise(resolve => setTimeout(resolve, 500));
      Swal.close();
      setIsSearchActive(false);

    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load product details'
      });
      setIsSearchActive(false);
    }
  };

  return (
    <div onClick={handleClick} className="hover:bg-gray-200 p-5 cursor-pointer border-b">
      <div className={`text-[#333] font-bold ${result?.isMaster ? "text-[18px]" : "text-[16px]"}`}>
        {(result?.displayName) && (
          <span className="font-bold text-[#444]">{result.displayName}</span>
        )}
      </div>
    </div>
  );
};

export default SearchResult;
