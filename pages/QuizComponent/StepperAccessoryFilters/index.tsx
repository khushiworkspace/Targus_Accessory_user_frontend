import React, { useContext, useEffect, useState } from "react";
import "../CustomStepper.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./StepperAccessoryFilters.css";
import "../../style.css";
import "../../CarouselComponent/Carousel.css";
import Image from "next/image";
import {
  handleAttributeFilterTranslation,
  handleTranslation,
} from "../../../utils";
import { TranslationContext } from "../../../components/TranslationProvider/TranslationProvider";

type TStepperccessoryFiltersProps = {
  filterValues?: any;
  handleChange: any;
};

export function capitalizeWords(str: string | undefined | null): string {
  // Check if str is undefined, null, or empty
  if (!str || typeof str !== 'string') {
    return '';
  }
  
  return str.replace(/\b\w/g, (match) => match.toUpperCase());
}

const StepperAccessoryFilters = ({
  filterValues,
  handleChange,
}: TStepperccessoryFiltersProps) => {
  const { selectedLanguage } = useContext(TranslationContext);
  const [itemsToShow, setItemsToShow] = useState(
    Math.min(3, filterValues?.length)
  );
  const [sliderReady, setSliderReady] = useState(false);
  const [showAllFilters, setShowAllFilters] = useState(
    Array(filterValues?.length).fill(false)
  );
  useEffect(() => {
    setItemsToShow(Math.min(3, filterValues?.length));
    setSliderReady(true);
  }, [filterValues]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 450) {
        setItemsToShow(Math.min(1, filterValues?.length));
      } else if (window.innerWidth <= 768) {
        setItemsToShow(Math.min(2, filterValues?.length));
      } else if (window.innerWidth <= 1200) {
        setItemsToShow(Math.min(3, filterValues?.length));
      } else {
        setItemsToShow(Math.min(3, filterValues?.length));
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [filterValues]);

  const settings = {
    dots: false,
    infinite: true,
    // infinite: filterValues?.length > itemsToShow,
    speed: 500,
    slidesToShow: itemsToShow,
    slidesToScroll: 1,
    // responsive: [
    //   {
    //     breakpoint: 1200,
    //     settings: {
    //       slidesToShow: 3,
    //       slidesToScroll: 3
    //     }
    //   },
    //   {
    //     breakpoint: 768,
    //     settings: {
    //       slidesToShow: 1,
    //       slidesToScroll: 1
    //     }
    //   },
    //   {
    //     breakpoint: 480,
    //     settings: {
    //       slidesToShow: 1,
    //       slidesToScroll: 1
    //     }
    //   }
    // ]
  };
  return (
    <div className="stepper-accessory-filter">
    <div className="inner-container">
      {sliderReady && (
        <Slider {...settings}>
          {filterValues?.map((filter: any, filterDataIndex: number) => {
            console.log(filter, "filter")
            const attributeName = capitalizeWords(filter.attributeName);
            return (
              <div
                key={filterDataIndex}
                className="filters"
                style={{ width: "32.33%" }}
              >
                <h5 className="mb-4 font-bold text-[18px] text-center">
                  {handleAttributeFilterTranslation(
                    "attributeName",
                    filterValues?.[filterDataIndex]?.attributeValues?.[filterDataIndex],
                    selectedLanguage,
                    attributeName
                  )}
                </h5>
                <div className="filter-values text-center mb-5">
                  {filter?.attributeValues
                    .slice(
                      0,
                      showAllFilters[filterDataIndex]
                        ? filter.attributeValues.length
                        : 5
                    )
                    .map((val: any, attributeValuesIndex: number) => {
                      const addFilters = `filterData[${filterDataIndex}].attributeValues[${attributeValuesIndex}].isSelected`;
                      return (
                        <label
                          key={attributeValuesIndex}
                          className={`filter-label mb-3 cursor-pointer filter-style ${
                            val.isSelected ? "selectedFilter" : ""
                          }`}
                        >
                          <input
                            className="form-check-input absolute"
                            style={{
                              pointerEvents: "none",
                              clip: "rect(0,0,0,0)",
                            }}
                            type="checkbox"
                            name={addFilters}
                            checked={val.isSelected}
                            onChange={() =>
                              handleChange(filterDataIndex, attributeValuesIndex)
                            }
                          />
                          {val.value} <span className={`${val.isSelected ? "text-white" : "text-cyan-500"}`}>({val?.count})</span>
                        </label>
                      );
                    })}
                </div>
                {filter.attributeValues.length > 5 && (
                  <div className="text-center">
                    <button
                      onClick={() => {
                        const updatedShowAllFilters = [...showAllFilters];
                        updatedShowAllFilters[filterDataIndex] =
                          !showAllFilters[filterDataIndex];
                        setShowAllFilters(updatedShowAllFilters);
                      }}
                      className="text-cyan-500"
                    >
                      {showAllFilters[filterDataIndex] ? "Less" : "See More"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </Slider>
      )}
    </div>
  </div>
  );
};

export default StepperAccessoryFilters;





