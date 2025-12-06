import React, { useContext, useEffect, useState } from "react";
import "./ToggleButton.css";
import { useRouter } from "next/router";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";

const ToggleButton = () => {
  const [isToggled, setIsToggled] = useState(true);
  const router = useRouter();
  const { rid, isretailer, regionId } = router.query;
  const { retailer, renderRetailer, regionList } = useContext(TranslationContext);
  const {_id: retailerId, retailerName}: any = retailer;
  const {regionName} : any = regionList;

  useEffect(() => {
    if (rid !== undefined && isretailer !== undefined) {
      setIsToggled(false);
    } else {
      setIsToggled(true);
    }
  }, [rid, isretailer]);

  const handleToggle = () => {
    if(!retailer || Object.keys(retailer).length === 0){
      return;
    }
    if (isretailer !== undefined) {
      const query = { ...router.query };
      delete query.isretailer;
      delete query.rid;
      router.push({
        pathname: "/",
        query: query,
      });
    } else {
      if (renderRetailer !== undefined && renderRetailer || retailer) {
        router.push(`/?regionId=${regionId}&isretailer=true&rid=${retailerId}`);
      }
    }
  };

  return (
    <label className="switch custom-toggle">
      <input type="checkbox" onChange={handleToggle} checked={isToggled} />
      <span className="slider round"></span>
      <span className="label-text">
        {isToggled ? (
          <strong>Regional: {regionName}</strong>
        ) : (
          <strong className="retailer">Retailer: {retailerName}</strong>
        )}
      </span>
    </label>
  );
};

export default ToggleButton;
