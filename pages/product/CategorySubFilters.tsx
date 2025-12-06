import React from 'react';
import { SubFilterRenderer } from './SubFilter';
import { FilterState } from './filterType';

type CategorySubFiltersProps = {
  categoryKey: string;
  filters: FilterState;
  onFilterChange: (filterId: string, value: string) => void;
  dynamicFilters?: any[];
  onDynamicFilterUpdate?: (formattedFilters: any[]) => void;
};

export const CategorySubFilters: React.FC<CategorySubFiltersProps> = ({
  categoryKey,
  filters,
  onFilterChange,
  dynamicFilters,
  onDynamicFilterUpdate
}) => {

  // If dynamic filters are available, render them using a single SubFilterRenderer
  if (dynamicFilters && dynamicFilters.length > 0) {
    return (
      <SubFilterRenderer
        selectedValues={[]} // Dynamic filters handle their own selection state via onChange/props usually, or we need to map it
        onChange={onFilterChange}
        dynamicFilters={dynamicFilters}
        onDynamicFilterUpdate={onDynamicFilterUpdate}
      />
    );
  }

  return null;
};