import React, { useEffect, useRef, useState } from "react";
import "../../app/globals.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Carousel.css";
import SubcategoryCard from "./SubcategoryCard";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { useContext } from "react";
import Image from "next/image";
import NoDataFound from "../../components/NoDataFound";

type TCustomCarouselProps = {
  initialSubcategories: any;
  currentlanguage: any;
};

const CarouselComponent = ({
  initialSubcategories,
  currentlanguage,
}: TCustomCarouselProps) => {
  const { translations } = useContext(TranslationContext);
  const sliderRef = useRef<Slider>(null);
  const [itemsToShow, setItemsToShow] = useState(
    Math.min(5, initialSubcategories?.length)
  );
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: itemsToShow,
    slidesToScroll: 1,
    afterChange: (index: number) => setCurrentSlide(index),
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 450) {
        setItemsToShow(Math.min(2, initialSubcategories?.length));
      } else if (window.innerWidth <= 768) {
        setItemsToShow(Math.min(3, initialSubcategories?.length));
      } else if (window.innerWidth <= 1200) {
        setItemsToShow(Math.min(4, initialSubcategories?.length));
      } else {
        setItemsToShow(Math.min(5, initialSubcategories?.length));
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [initialSubcategories]);

  const goToPrev = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const goToNext = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };



  const filteredSubcategories = initialSubcategories?.filter((item: any) => 
    item.subcategoryName === 'privacy filter' || 
    item.subcategoryName === 'security locks' || 

    item.subcategoryName === 'charger' ||
    item.subcategoryName === 'laptop cases' ||
    item.subcategoryName === 'tablet cases'
    //||
    //item.subcategoryName === 'docking station' ||
    //item.subcategoryName === 'usb-hub'

  );

  return (
  <>
    {filteredSubcategories?.length > 0 ? (
      <div className="custom-carousel">
        <div className="container" style={{padding:"0 15px"}}>
          <Slider {...settings} ref={sliderRef}>
            {filteredSubcategories?.map((item: any, index: number) => (
              <div key={index}>
                <SubcategoryCard
                  subCategory={item}
                  currentlanguage={currentlanguage}
                />
              </div>
            ))}
          </Slider>
          
          {/* prev and next button will be displayed always no matter how many items are there  */}
          {/* <div className="prev-next-btn">
            <button
              className={`slick-prev show-slick-prev ${currentSlide === 0 ? 'disabled' : ''}`}
              onClick={goToPrev}
              disabled={currentSlide === 0}
            >
              Prev
            </button>
            <button
              className={`slick-next show-slick-next ${currentSlide + itemsToShow >= filteredSubcategories?.length ? 'disabled' : ''}`}
              onClick={goToNext}
              disabled={currentSlide + itemsToShow >= filteredSubcategories?.length}
            >
              Next
            </button>
          </div> */}


<div className="prev-next-btn mobile-only">
  <button
    className={`slick-prev show-slick-prev ${currentSlide === 0 ? 'disabled' : ''}`}
    onClick={goToPrev}
    disabled={currentSlide === 0}
  >
    
  </button>
  <button
    className={`slick-next show-slick-next ${currentSlide + itemsToShow >= filteredSubcategories?.length ? 'disabled' : ''}`}
    onClick={goToNext}
    disabled={currentSlide + itemsToShow >= filteredSubcategories?.length}
  >
    
  </button>
</div>

        </div>
      </div>
    ) : (
      <div className="container">
        <NoDataFound />
      </div>
    )}
  </>
);
};

export default CarouselComponent;
