import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductDetailsSkeleton = () => {
  return (
    <div className="w-full mt-15 product-details-page py-5">
      <div className="container">
        <div className="pb-10 pb-lg-10 detail-page-heading">
          <h2 className="capitalize">
            <Skeleton width={1392} height={40} />
          </h2>
        </div>
      </div>

      <div className="container">
        <div className="product-content-carousel">
          <div className="product-details-carousel">
            <Skeleton
              width={650}
              height={500}
              style={{ marginBottom: "30px" }}
            />
            <div className="flex items-center justify-center">
              <Skeleton width={100} height={100} />
              <Skeleton width={100} height={100} className="ms-4" />
              <Skeleton width={100} height={100} className="ms-4" />
              <Skeleton width={100} height={100} className="ms-4" />
            </div>
          </div>
          <div className="product-details-content">
            <Skeleton width={700} height={50} />
            <div className="flex items-center justify-between mt-4">
              <Skeleton width={100} height={50} />
              <Skeleton width={250} height={50} />
            </div>
            <div className="mt-10">
              <Skeleton width={700} height={60} className="mb-4" />

              <Skeleton width={700} height={60} className="mb-4" />
              <Skeleton width={700} height={60} className="mb-4" />
              <Skeleton width={700} height={60} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
