import { useState, useEffect, useCallback } from 'react';
import { filterConfigurations } from './filterConfig';
import { FilterState } from './filterType';
import { Actor } from 'next/font/google';

export const useFilterManager = (categoryKey: string) => {
  const [filters, setFilters] = useState<FilterState>({});

  // Initialize filters based on category config
  useEffect(() => {
    const config = filterConfigurations[categoryKey];
    if (!config) {
      setFilters({});
      return;
    }

    const initialFilters: FilterState = {};
    config.subFilters.forEach(filter => {
      initialFilters[filter.id] = filter.type === 'radio' ? null : [];
    });
    
    setFilters(initialFilters);
  }, [categoryKey]);

  // Handle filter change
  const handleFilterChange = useCallback((filterId: string, value: string) => {
    setFilters(prev => {
      const config = filterConfigurations[categoryKey];
      if (!config) return prev;

      const filterConfig = config.subFilters.find(f => f.id === filterId);
      if (!filterConfig) return prev;

      if (filterConfig.type === 'radio') {
        // Radio: toggle on/off
        return {
          ...prev,
          [filterId]: prev[filterId] === value ? null : value
        };
      } else {
        // Checkbox: add/remove from array
        const currentValues = (prev[filterId] as string[]) || [];
        return {
          ...prev,
          [filterId]: currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value]
        };
      }
    });
  }, [categoryKey]);

  // Reset all filters
  const resetFilters = useCallback(() => {
    const config = filterConfigurations[categoryKey];
    if (!config) {
      setFilters({});
      return;
    }

    const resetFilters: FilterState = {};
    config.subFilters.forEach(filter => {
      resetFilters[filter.id] = filter.type === 'radio' ? null : [];
    });
    setFilters(resetFilters);
  }, [categoryKey]);

  // Get active filters (for API calls or display)
  const getActiveFilters = useCallback(() => {
    const active: Record<string, string[]> = {};
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value === null) return;
      
      if (Array.isArray(value) && value.length > 0) {
        active[key] = value;
      } else if (typeof value === 'string') {
        active[key] = [value];
      }
    });
   
 
    return active;
  }, [filters]);
 

  return { 
    filters, 
    handleFilterChange, 
    resetFilters,
    getActiveFilters 
  };
};