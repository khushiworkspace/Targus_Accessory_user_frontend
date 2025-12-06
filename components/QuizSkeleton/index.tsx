import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type TQuizSkeletonProps = {
  numberOfInput: number;
};

const QuizSkeleton: React.FC<TQuizSkeletonProps> = ({ numberOfInput }) => {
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
            <div className="card p-5" >
              <div className="text-center w-full flex justify-center">
                <h3 style={{ fontSize: "28px" }} className="fw-bolder">
                  <Skeleton width={300} height={300} />
                </h3>
                <div className="mt-3 flex justify-center">
                  {/* <Skeleton
                    width={150}
                    height={40}
                    style={{ borderRadius: "25px" }}
                  /> */}
                  {/* <Skeleton
                    width={230}
                    height={40}
                    style={{ borderRadius: "25px", marginLeft: "15px" }}
                  /> */}
                </div>
                
              
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default QuizSkeleton;
