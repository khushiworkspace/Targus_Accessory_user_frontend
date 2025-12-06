import React, { useContext, useEffect, useRef, useState } from "react";
import "../QuizComponent/CustomStepper.css";
import Accordion from "../../components/Accordion";
import "../QuizComponent/CustomStepper.css";
import './filters.css';
import { handleFilterTranslation } from "../../utils";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { CategorySubFilters } from "./CategorySubFilters";
import { useFilterManager } from "./useFilterManager";

type TStepperAccessoryFiltersProps = {
  filterValues?: any;
  handleChange: any;
  selectedCategory?: string;
  onSubFiltersChange?: (filters: Record<string, string[]>) => void;
  dynamicFilters?: any[];
  onDynamicFilterChange?: (formattedFilters: any[]) => void;
};

const AccessoryFilters = ({
  filterValues,
  handleChange,
  selectedCategory = '',
  onSubFiltersChange,
  dynamicFilters,
  onDynamicFilterChange
}: TStepperAccessoryFiltersProps) => {
  const { selectedLanguage } = useContext(TranslationContext);
  const didInitialize = useRef(false);

  // Define allowed categories 
  const allowedCategories = [
    'privacy filter',
    'charger',
    'security locks',
    'laptop cases',
    'tablet cases',
    'docking station'
  ];

  // Filter the values but keep track of original index
  const filteredValuesWithIndex = filterValues
    ? filterValues.filter((filter: any) =>
      allowedCategories.includes(filter.subcategory.toLowerCase())
    ).map((filter: any) => ({
      ...filter,
      originalIndex: filterValues.findIndex((f: any) => f.id === filter.id),
    }))
    : [];

  // Check which category is currently selected
  const selectedCategoryKey = filteredValuesWithIndex.find((f: any) => f.isSelected)?.subcategory.toLowerCase()
    || selectedCategory.toLowerCase();

  // Initialize sub-filter manager for the selected category
  const { filters: subFilters, handleFilterChange: handleSubFilterChange, resetFilters, getActiveFilters } =
    useFilterManager(selectedCategoryKey);

  // Get existing categories from filterValues
  const existingCategories = filteredValuesWithIndex.map((filter: any) =>
    filter.subcategory.toLowerCase()
  );

  // Create placeholder filters for missing categories
  const missingFilters = allowedCategories
    .filter(category => !existingCategories.includes(category))
    .map(category => ({
      id: `placeholder-${category}`,
      subcategory: category,
      isSelected: false,
      isPlaceholder: true,
      translations: []
    }));

  // State for placeholder filters
  const [placeholderFilters, setPlaceholderFilters] = useState(missingFilters);

  // Local state to track selected filters
  const [localSelectedFilter, setLocalSelectedFilter] = useState<string | null>(null);

  // Combine existing and placeholder filters
  const allFilters = [...filteredValuesWithIndex, ...placeholderFilters];

  // Initialize filters once - unselect all filters on initial render
  useEffect(() => {
    if (!didInitialize.current && filterValues?.length > 0) {
      const selectedFilters = filteredValuesWithIndex.filter((f: any) => f.isSelected);

      if (selectedFilters.length > 0) {
        setLocalSelectedFilter(null);

        setPlaceholderFilters(prev =>
          prev.map(f => ({
            ...f,
            isSelected: false
          }))
        );

        selectedFilters.forEach((filter: any) => {
          setTimeout(() => {
            handleChange(filter.originalIndex);
          }, 50 * selectedFilters.indexOf(filter));
        });
      }

      didInitialize.current = true;
    }
  }, [filterValues]);

  // Reset sub-filters when category changes or is deselected
  useEffect(() => {
    if (!selectedCategoryKey) {
      resetFilters();
    }
  }, [selectedCategoryKey, resetFilters]);


  const prevActiveFiltersRef = useRef<string>("");

  useEffect(() => {
    const activeFilters = getActiveFilters();
    const activeFiltersStr = JSON.stringify(activeFilters);

 
    if (activeFiltersStr !== prevActiveFiltersRef.current) {
      prevActiveFiltersRef.current = activeFiltersStr;

      // console.log(' Filter values changed:', Object.values(activeFilters));

      // Call the callback if provided
      if (onSubFiltersChange) {
        onSubFiltersChange(activeFilters);
      }
    }
  }, [subFilters, getActiveFilters, onSubFiltersChange]);

  const handleFilterSelection = (selectedFilter: any) => {
    // Reset sub-filters when switching categories
    resetFilters();

  
    if (selectedFilter.isPlaceholder) {
      const isSelected = localSelectedFilter === selectedFilter.id;

      setLocalSelectedFilter(isSelected ? null : selectedFilter.id);

      setPlaceholderFilters(prev =>
        prev.map(f => ({
          ...f,
          isSelected: isSelected ? false : f.id === selectedFilter.id,
        }))
      );
      return;
    }

    setPlaceholderFilters(prev =>
      prev.map(f => ({
        ...f,
        isSelected: false,
      }))
    );

    setLocalSelectedFilter(selectedFilter.id);
    handleChange(selectedFilter.originalIndex);
  };

  const hasSubFilters = selectedCategoryKey && allowedCategories.includes(selectedCategoryKey);

  return (
    <>
      <div className="me-4">
        {/* Main Category Selection */}
        <Accordion
          title="Categories"
          opened={true}
          htmlContent={
            <div className="flex flex-col justify-between">
              {allFilters?.map((filter: any) => {
                const isSelected = filter.isSelected;

                return (
                  <div key={filter.id} className="flex flex-row custom-checkbox">
                    <label
                      className={`filter-label mb-3 cursor-pointer container`}
                    >
                      <input
                        type="checkbox"
                        name={filter.isPlaceholder ? undefined : `filterValues[${filter.originalIndex}].isSelected`}
                        checked={isSelected}
                        onChange={() => handleFilterSelection(filter)}
                        className="me-2"
                      />
                      {handleFilterTranslation(
                        "subcategoryName",
                        filter?.translations,
                        selectedLanguage,
                        filter?.subcategory
                      )}
                      <span className="checkmark"></span>
                    </label>
                  </div>
                );
              })}
            </div>
          }
        />

        {/* Dynamic Sub-Filters based on selected category */}
        {hasSubFilters && (
          <CategorySubFilters
            categoryKey={selectedCategoryKey}
            filters={subFilters}
            onFilterChange={handleSubFilterChange}
            dynamicFilters={dynamicFilters}
            onDynamicFilterUpdate={onDynamicFilterChange}
          />
        )}
      </div>
    </>
  );
};

export default AccessoryFilters;