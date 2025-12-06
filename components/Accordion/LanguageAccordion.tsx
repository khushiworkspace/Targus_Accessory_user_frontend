import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./Accordion.css";

type TAccordionProps = {
  title: string;
  htmlContent: any;
  opened: boolean;
  src?: string;
};

const LanguageAccordion = ({
  title,
  htmlContent,
  opened,
  src,
}: TAccordionProps) => {
  const [isOpen, setIsOpen] = useState(opened);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth <= 768) {
        setIsOpen(false);
      }
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="custom-accordion language-accordion">
      {isOpen && <div className="accordion-content">{htmlContent}</div>}
      <button className="accordion-button" onClick={toggleAccordion}>
        {title}{" "}
        {isOpen ? (
          <Image
            className="ms-3 object-cover close-icon"
            alt="icon"
            src={src ? src : "/assests/images/right-arrow.png"}
            width={15}
            height={15}
          />
        ) : (
          <Image
            className="ms-3 object-cover"
            alt="icon"
            src={src ? src : "/assests/images/right-arrow.png"}
            width={15}
            height={15}
          />
        )}
      </button>
    </div>
  );
};

export default LanguageAccordion;
