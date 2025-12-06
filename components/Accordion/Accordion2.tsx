import React, { useState } from "react";
import Image from "next/image";
import "./Accordion.css";

type TAccordionProps = {
  title: string;
  htmlContent: any;
  opened: boolean;
  src?: string;
  toggleAccordions?:any;
};

const Accordion2 = ({ title, htmlContent, opened, src , toggleAccordions}: TAccordionProps) => {

  const handleClick = () => {
    toggleAccordions(title);
  };
  return (
    <div className="custom-accordion">
      <button className="accordion-button" onClick={handleClick}>
        {title}{" "}
        {opened ? (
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
      {opened && <div className="accordion-content">{htmlContent}</div>}
    </div>
  );
};

export default Accordion2;
