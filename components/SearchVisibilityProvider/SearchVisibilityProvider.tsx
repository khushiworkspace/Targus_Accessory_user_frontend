import React, { createContext, useState } from 'react';

type SearchVisibilityContextType = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchActive: boolean;
  setIsSearchActive: (active: boolean) => void;
  filterProductsBySearch: (products: any[]) => any[];
};

const initSearchVisibilityContextState: SearchVisibilityContextType = {
  searchQuery: '',
  setSearchQuery: () => {},
  isSearchActive: false,
  setIsSearchActive: () => {},
  filterProductsBySearch: (products) => products,
};

export const SearchVisibilityContext = createContext(initSearchVisibilityContextState);

export const SearchVisibilityProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const filterProductsBySearch = (products: any[]) => {
    if (!searchQuery.trim()) return products;

    return products.filter((product) => {
      const searchableFields = [
        product.accessoryName,
        product.description,
        product.productCode,
      ];

      return searchableFields.some(field => 
        field?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  };

  const value = {
    searchQuery,
    setSearchQuery,
    isSearchActive,
    setIsSearchActive,
    filterProductsBySearch
  };

  return (
    <SearchVisibilityContext.Provider value={value}>
      {children}
    </SearchVisibilityContext.Provider>
  );
};

export const useSearchVisibility = () => {
  const context = React.useContext(SearchVisibilityContext);
  if (context === undefined) {
    throw new Error('useSearchVisibility must be used within a SearchVisibilityProvider');
  }
  return context;
}; 