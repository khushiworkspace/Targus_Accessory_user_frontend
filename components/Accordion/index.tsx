import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./Accordion.css";

type TAccordionProps = {
  title: string;
  htmlContent: any;
  opened: boolean;
  src?: string;
};

const Accordion = ({ title, htmlContent, opened, src }: TAccordionProps) => {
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
    <div className="custom-accordion">
      <button className="accordion-button" onClick={toggleAccordion}>
        {title}{" "}
        {isOpen ? (
          <Image
            className="ms-3 object-cover"
            alt="icon"
            src={src ? src : "/assets/images/top-white-icon.png"}
            width={20}
            height={20}
          />
        ) : (
          <Image
            className="ms-3 object-cover close-icon"
            alt="icon"
            src={src ? src : "/assets/images/top-white-icon.png"}
            width={20}
            height={20}
          />
        )}
      </button>
      {isOpen && <div className="accordion-content">{htmlContent}</div>}
    </div>
  );
};

export default Accordion;
