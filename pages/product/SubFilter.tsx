import React, { useState, useEffect } from 'react';
import Accordion from "../../components/Accordion";

type SubFilterRendererProps = {
  selectedValues: string[] | string | null;
  onChange: (filterId: string, value: string) => void;
  dynamicFilters?: any[];
  onDynamicFilterUpdate?: (formattedFilters: any[]) => void;
};

export const SubFilterRenderer: React.FC<SubFilterRendererProps> = ({
  selectedValues,
  onChange,
  dynamicFilters,
  onDynamicFilterUpdate
}) => {
  // Local state to track selected options for dynamic filters
  // Structure: { [filterTitle]: Set<optionValue> }
  const [selectedDynamicFilters, setSelectedDynamicFilters] = useState<Record<string, Set<string>>>({});

  const handleCheckboxChange = (filter: any, optionValue: string) => {
    const newSelection = { ...selectedDynamicFilters };
    if (!newSelection[filter.title]) {
      newSelection[filter.title] = new Set();
    }

    if (newSelection[filter.title].has(optionValue)) {
      newSelection[filter.title].delete(optionValue);
    } else {
      newSelection[filter.title].add(optionValue);
    }

    setSelectedDynamicFilters(newSelection);

    // Generate the formatted output
    if (onDynamicFilterUpdate && dynamicFilters) {
      const formattedOutput = dynamicFilters.map(f => {
        const selectedOptions = f.option?.filter((opt: any) =>
          newSelection[f.title]?.has(opt.value)
        ) || [];

        // Return the filter object with ONLY selected options
        // If no options selected, we still return the filter object with empty options array as per user example for "Dock Technology"
        return {
          ...f,
          option: selectedOptions
        };
      }).filter((f: any) => f.option && f.option.length > 0);

      onDynamicFilterUpdate(formattedOutput);
    }
  };

  // Render dynamic filters if available
  if (dynamicFilters && dynamicFilters.length > 0) {
    return (
      <div className="mb-4">
        {dynamicFilters.map((filter: any, index: number) => (
          <div key={index} className="mb-4 mt-4">
            <Accordion
              title={filter.title}
              opened={true}
              htmlContent={
                <div className="flex flex-col">
                  {filter.option?.map((opt: any, optIndex: number) => {
                    const isSelected = selectedDynamicFilters[filter.title]?.has(opt.value);
                    return (
                      <div key={optIndex} className="flex flex-row custom-checkbox mb-2">
                        <label className="filter-label cursor-pointer container">
                          <input
                            type="checkbox"
                            checked={!!isSelected}
                            onChange={() => handleCheckboxChange(filter, opt.value)}
                            className="me-2"
                          />
                          {opt.value}
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              }
            />
          </div>
        ))}
      </div>
    );
  }

  return null;
};