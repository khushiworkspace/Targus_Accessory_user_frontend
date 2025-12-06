"use client";
import dynamic from "next/dynamic";
import "./searchresults.css";

// Dynamically import the SearchResult component for SSR compatibility
const SearchResult = dynamic(() => import("./searchresult"), { ssr: false });

type ResultItem = {
  _id: string;
  brand: string;
  productName: string;
  product_family: string;
  product_code: string;
  modelNumber: string;
  displayName: string;
  isMaster: boolean;
};

type SearchResultsListProps = {
  results: ResultItem[]; 
  handleSearchResultClick: (result: ResultItem) => void;
  handleLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
};

const SearchResultsList = ({
  results = [], // Default to an empty array
  handleSearchResultClick,
  handleLoadMore,
  hasMore = false,
  isLoadingMore = false,
}: SearchResultsListProps) => {
  return (
    <div className="search-result-list">
      
      <div className="w-full bg-white flex flex-col shadow-md overflow-y-auto result-container">
        {results.length === 0 ? (
          <div className="text-center py-4 text-gray-600">
            No results found.
          </div>
        ) : (
          results.map((result) => (
            <SearchResult
              key={result._id}
              result={result}
              handleSearchResultClick={() => handleSearchResultClick(result)}
            />
          ))
        )}

        {hasMore && handleLoadMore && (
          <button
            onClick={handleLoadMore}
            className="py-2 px-4  text-gray font-medium rounded  transition-all mx-4 my-2"
            disabled={isLoadingMore}
            aria-disabled={isLoadingMore}
          >
            {isLoadingMore ? "Loading..." : "View More Results"}
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchResultsList;

