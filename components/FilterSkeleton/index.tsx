import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type TFilterSkeletonProps = {
  numberOfInput: number;
};

const FilterSkeleton: React.FC<TFilterSkeletonProps> = ({ numberOfInput }) => {
  return (
    <>
      {[...Array(numberOfInput)].map((t: number, index: number) => {
        const cellIndex = index * 2 + index;
        return (
          <div
            key={cellIndex}
            style={{ marginLeft: "15px" }}
            className="col-lg-6 mb-10"
          >
            <div className="card p-5" style={{ border: "2px solid #e1e3ea" }}>
              <div className="text-center">
                <h3 style={{ fontSize: "28px" }} className="fw-bolder">
                  <Skeleton width={400} height={30} />
                </h3>
                <div className="mt-3 flex justify-center">
                  <Skeleton
                    width={150}
                    height={40}
                    style={{ borderRadius: "25px" }}
                  />
                  <Skeleton
                    width={230}
                    height={40}
                    style={{ borderRadius: "25px", marginLeft: "15px" }}
                  />
                </div>
                <div className="mt-3 flex justify-center">
                  <Skeleton
                    width={110}
                    height={40}
                    style={{ borderRadius: "25px" }}
                  />
                  <Skeleton
                    width={110}
                    height={40}
                    style={{ borderRadius: "25px", marginLeft: "15px" }}
                  />
                  <Skeleton
                    width={130}
                    height={40}
                    style={{ borderRadius: "25px", marginLeft: "15px" }}
                  />
                </div>
                <div
                  className="mt-3 flex justify-center"
                  style={{ fontSize: "20px" }}
                >
                  <Skeleton
                    width={200}
                    height={40}
                    style={{ borderRadius: "25px" }}
                  />
                  <Skeleton
                    width={100}
                    height={40}
                    style={{ borderRadius: "25px", marginLeft: "15px" }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default FilterSkeleton;
